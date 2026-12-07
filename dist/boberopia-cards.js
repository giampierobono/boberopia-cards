const zt=globalThis,$i=zt.ShadowRoot&&(zt.ShadyCSS===void 0||zt.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,xi=Symbol(),Ir=new WeakMap;let Br=class{constructor(t,e,i){if(this._$cssResult$=!0,i!==xi)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e}get styleSheet(){let t=this.o;const e=this.t;if($i&&t===void 0){const i=e!==void 0&&e.length===1;i&&(t=Ir.get(e)),t===void 0&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),i&&Ir.set(e,t))}return t}toString(){return this.cssText}};const C=t=>new Br(typeof t=="string"?t:t+"",void 0,xi),M=(t,...e)=>{const i=t.length===1?t[0]:e.reduce((r,n,o)=>r+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+t[o+1],t[0]);return new Br(i,t,xi)},ja=(t,e)=>{if($i)t.adoptedStyleSheets=e.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(const i of e){const r=document.createElement("style"),n=zt.litNonce;n!==void 0&&r.setAttribute("nonce",n),r.textContent=i.cssText,t.appendChild(r)}},Pr=$i?t=>t:t=>t instanceof CSSStyleSheet?(e=>{let i="";for(const r of e.cssRules)i+=r.cssText;return C(i)})(t):t;const{is:Ia,defineProperty:Ba,getOwnPropertyDescriptor:Pa,getOwnPropertyNames:qa,getOwnPropertySymbols:Ha,getPrototypeOf:Ua}=Object,Xe=globalThis,qr=Xe.trustedTypes,Qa=qr?qr.emptyScript:"",Hr=Xe.reactiveElementPolyfillSupport,ct=(t,e)=>t,ki={toAttribute(t,e){switch(e){case Boolean:t=t?Qa:null;break;case Object:case Array:t=t==null?t:JSON.stringify(t)}return t},fromAttribute(t,e){let i=t;switch(e){case Boolean:i=t!==null;break;case Number:i=t===null?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t)}catch{i=null}}return i}},Ur=(t,e)=>!Ia(t,e),Qr={attribute:!0,type:String,converter:ki,reflect:!1,useDefault:!1,hasChanged:Ur};Symbol.metadata??(Symbol.metadata=Symbol("metadata")),Xe.litPropertyMetadata??(Xe.litPropertyMetadata=new WeakMap);let Je=class extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??(this.l=[])).push(t)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,e=Qr){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(t)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(t,e),!e.noAccessor){const i=Symbol(),r=this.getPropertyDescriptor(t,i,e);r!==void 0&&Ba(this.prototype,t,r)}}static getPropertyDescriptor(t,e,i){const{get:r,set:n}=Pa(this.prototype,t)??{get(){return this[e]},set(o){this[e]=o}};return{get:r,set(o){const s=r==null?void 0:r.call(this);n==null||n.call(this,o),this.requestUpdate(t,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(t){return this.elementProperties.get(t)??Qr}static _$Ei(){if(this.hasOwnProperty(ct("elementProperties")))return;const t=Ua(this);t.finalize(),t.l!==void 0&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties)}static finalize(){if(this.hasOwnProperty(ct("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ct("properties"))){const e=this.properties,i=[...qa(e),...Ha(e)];for(const r of i)this.createProperty(r,e[r])}const t=this[Symbol.metadata];if(t!==null){const e=litPropertyMetadata.get(t);if(e!==void 0)for(const[i,r]of e)this.elementProperties.set(i,r)}this._$Eh=new Map;for(const[e,i]of this.elementProperties){const r=this._$Eu(e,i);r!==void 0&&this._$Eh.set(r,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(t){const e=[];if(Array.isArray(t)){const i=new Set(t.flat(1/0).reverse());for(const r of i)e.unshift(Pr(r))}else t!==void 0&&e.push(Pr(t));return e}static _$Eu(t,e){const i=e.attribute;return i===!1?void 0:typeof i=="string"?i:typeof t=="string"?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){var t;this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),(t=this.constructor.l)==null||t.forEach(e=>e(this))}addController(t){var e;(this._$EO??(this._$EO=new Set)).add(t),this.renderRoot!==void 0&&this.isConnected&&((e=t.hostConnected)==null||e.call(t))}removeController(t){var e;(e=this._$EO)==null||e.delete(t)}_$E_(){const t=new Map,e=this.constructor.elementProperties;for(const i of e.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t)}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ja(t,this.constructor.elementStyles),t}connectedCallback(){var t;this.renderRoot??(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(t=this._$EO)==null||t.forEach(e=>{var i;return(i=e.hostConnected)==null?void 0:i.call(e)})}enableUpdating(t){}disconnectedCallback(){var t;(t=this._$EO)==null||t.forEach(e=>{var i;return(i=e.hostDisconnected)==null?void 0:i.call(e)})}attributeChangedCallback(t,e,i){this._$AK(t,i)}_$ET(t,e){var i;const r=this.constructor.elementProperties.get(t),n=this.constructor._$Eu(t,r);if(n!==void 0&&r.reflect===!0){const o=(((i=r.converter)==null?void 0:i.toAttribute)!==void 0?r.converter:ki).toAttribute(e,r.type);this._$Em=t,o==null?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(t,e){var i,r;const n=this.constructor,o=n._$Eh.get(t);if(o!==void 0&&this._$Em!==o){const s=n.getPropertyOptions(o),a=typeof s.converter=="function"?{fromAttribute:s.converter}:((i=s.converter)==null?void 0:i.fromAttribute)!==void 0?s.converter:ki;this._$Em=o;const c=a.fromAttribute(e,s.type);this[o]=c??((r=this._$Ej)==null?void 0:r.get(o))??c,this._$Em=null}}requestUpdate(t,e,i,r=!1,n){var o;if(t!==void 0){const s=this.constructor;if(r===!1&&(n=this[t]),i??(i=s.getPropertyOptions(t)),!((i.hasChanged??Ur)(n,e)||i.useDefault&&i.reflect&&n===((o=this._$Ej)==null?void 0:o.get(t))&&!this.hasAttribute(s._$Eu(t,i))))return;this.C(t,e,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(t,e,{useDefault:i,reflect:r,wrapped:n},o){i&&!(this._$Ej??(this._$Ej=new Map)).has(t)&&(this._$Ej.set(t,o??e??this[t]),n!==!0||o!==void 0)||(this._$AL.has(t)||(this.hasUpdated||i||(e=void 0),this._$AL.set(t,e)),r===!0&&this._$Em!==t&&(this._$Eq??(this._$Eq=new Set)).add(t))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}const t=this.scheduleUpdate();return t!=null&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var t;if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??(this.renderRoot=this.createRenderRoot()),this._$Ep){for(const[n,o]of this._$Ep)this[n]=o;this._$Ep=void 0}const r=this.constructor.elementProperties;if(r.size>0)for(const[n,o]of r){const{wrapped:s}=o,a=this[n];s!==!0||this._$AL.has(n)||a===void 0||this.C(n,void 0,o,a)}}let e=!1;const i=this._$AL;try{e=this.shouldUpdate(i),e?(this.willUpdate(i),(t=this._$EO)==null||t.forEach(r=>{var n;return(n=r.hostUpdate)==null?void 0:n.call(r)}),this.update(i)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(i)}willUpdate(t){}_$AE(t){var e;(e=this._$EO)==null||e.forEach(i=>{var r;return(r=i.hostUpdated)==null?void 0:r.call(i)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(t)),this.updated(t)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return!0}update(t){this._$Eq&&(this._$Eq=this._$Eq.forEach(e=>this._$ET(e,this[e]))),this._$EM()}updated(t){}firstUpdated(t){}};Je.elementStyles=[],Je.shadowRootOptions={mode:"open"},Je[ct("elementProperties")]=new Map,Je[ct("finalized")]=new Map,Hr==null||Hr({ReactiveElement:Je}),(Xe.reactiveElementVersions??(Xe.reactiveElementVersions=[])).push("2.1.2");const St=globalThis,Gr=t=>t,Nt=St.trustedTypes,Zr=Nt?Nt.createPolicy("lit-html",{createHTML:t=>t}):void 0,Yr="$lit$",Oe=`lit$${Math.random().toFixed(9).slice(2)}$`,Vr="?"+Oe,Ga=`<${Vr}>`,Qe=document,dt=()=>Qe.createComment(""),pt=t=>t===null||typeof t!="object"&&typeof t!="function",vi=Array.isArray,Za=t=>vi(t)||typeof(t==null?void 0:t[Symbol.iterator])=="function",Ci=`[ 	
\f\r]`,ut=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Wr=/-->/g,Rr=/>/g,Ge=RegExp(`>|${Ci}(?:([^\\s"'>=/]+)(${Ci}*=${Ci}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Kr=/'/g,Xr=/"/g,Jr=/^(?:script|style|textarea|title)$/i,_r=t=>(e,...i)=>({_$litType$:t,strings:e,values:i}),m=_r(1),u=_r(2),ve=Symbol.for("lit-noChange"),d=Symbol.for("lit-nothing"),en=new WeakMap,Ze=Qe.createTreeWalker(Qe,129);function tn(t,e){if(!vi(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return Zr!==void 0?Zr.createHTML(e):e}const Ya=(t,e)=>{const i=t.length-1,r=[];let n,o=e===2?"<svg>":e===3?"<math>":"",s=ut;for(let a=0;a<i;a++){const c=t[a];let h,f,b=-1,w=0;for(;w<c.length&&(s.lastIndex=w,f=s.exec(c),f!==null);)w=s.lastIndex,s===ut?f[1]==="!--"?s=Wr:f[1]!==void 0?s=Rr:f[2]!==void 0?(Jr.test(f[2])&&(n=RegExp("</"+f[2],"g")),s=Ge):f[3]!==void 0&&(s=Ge):s===Ge?f[0]===">"?(s=n??ut,b=-1):f[1]===void 0?b=-2:(b=s.lastIndex-f[2].length,h=f[1],s=f[3]===void 0?Ge:f[3]==='"'?Xr:Kr):s===Xr||s===Kr?s=Ge:s===Wr||s===Rr?s=ut:(s=Ge,n=void 0);const g=s===Ge&&t[a+1].startsWith("/>")?" ":"";o+=s===ut?c+Ga:b>=0?(r.push(h),c.slice(0,b)+Yr+c.slice(b)+Oe+g):c+Oe+(b===-2?a:g)}return[tn(t,o+(t[i]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]};class Lt{constructor({strings:e,_$litType$:i},r){let n;this.parts=[];let o=0,s=0;const a=e.length-1,c=this.parts,[h,f]=Ya(e,i);if(this.el=Lt.createElement(h,r),Ze.currentNode=this.el.content,i===2||i===3){const b=this.el.content.firstChild;b.replaceWith(...b.childNodes)}for(;(n=Ze.nextNode())!==null&&c.length<a;){if(n.nodeType===1){if(n.hasAttributes())for(const b of n.getAttributeNames())if(b.endsWith(Yr)){const w=f[s++],g=n.getAttribute(b).split(Oe),k=/([.?@])?(.*)/.exec(w);c.push({type:1,index:o,name:k[2],strings:g,ctor:k[1]==="."?Wa:k[1]==="?"?Ra:k[1]==="@"?Ka:Ot}),n.removeAttribute(b)}else b.startsWith(Oe)&&(c.push({type:6,index:o}),n.removeAttribute(b));if(Jr.test(n.tagName)){const b=n.textContent.split(Oe),w=b.length-1;if(w>0){n.textContent=Nt?Nt.emptyScript:"";for(let g=0;g<w;g++)n.append(b[g],dt()),Ze.nextNode(),c.push({type:2,index:++o});n.append(b[w],dt())}}}else if(n.nodeType===8)if(n.data===Vr)c.push({type:2,index:o});else{let b=-1;for(;(b=n.data.indexOf(Oe,b+1))!==-1;)c.push({type:7,index:o}),b+=Oe.length-1}o++}}static createElement(e,i){const r=Qe.createElement("template");return r.innerHTML=e,r}}function _e(t,e,i=t,r){var n,o;if(e===ve)return e;let s=r!==void 0?(n=i._$Co)==null?void 0:n[r]:i._$Cl;const a=pt(e)?void 0:e._$litDirective$;return(s==null?void 0:s.constructor)!==a&&((o=s==null?void 0:s._$AO)==null||o.call(s,!1),a===void 0?s=void 0:(s=new a(t),s._$AT(t,i,r)),r!==void 0?(i._$Co??(i._$Co=[]))[r]=s:i._$Cl=s),s!==void 0&&(e=_e(t,s._$AS(t,e.values),s,r)),e}class Va{constructor(e,i){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=i}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){const{el:{content:i},parts:r}=this._$AD,n=((e==null?void 0:e.creationScope)??Qe).importNode(i,!0);Ze.currentNode=n;let o=Ze.nextNode(),s=0,a=0,c=r[0];for(;c!==void 0;){if(s===c.index){let h;c.type===2?h=new lt(o,o.nextSibling,this,e):c.type===1?h=new c.ctor(o,c.name,c.strings,this,e):c.type===6&&(h=new Xa(o,this,e)),this._$AV.push(h),c=r[++a]}s!==(c==null?void 0:c.index)&&(o=Ze.nextNode(),s++)}return Ze.currentNode=Qe,n}p(e){let i=0;for(const r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,i),i+=r.strings.length-2):r._$AI(e[i])),i++}}class lt{get _$AU(){var e;return((e=this._$AM)==null?void 0:e._$AU)??this._$Cv}constructor(e,i,r,n){this.type=2,this._$AH=d,this._$AN=void 0,this._$AA=e,this._$AB=i,this._$AM=r,this.options=n,this._$Cv=(n==null?void 0:n.isConnected)??!0}get parentNode(){let e=this._$AA.parentNode;const i=this._$AM;return i!==void 0&&(e==null?void 0:e.nodeType)===11&&(e=i.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,i=this){e=_e(this,e,i),pt(e)?e===d||e==null||e===""?(this._$AH!==d&&this._$AR(),this._$AH=d):e!==this._$AH&&e!==ve&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Za(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==d&&pt(this._$AH)?this._$AA.nextSibling.data=e:this.T(Qe.createTextNode(e)),this._$AH=e}$(e){var i;const{values:r,_$litType$:n}=e,o=typeof n=="number"?this._$AC(e):(n.el===void 0&&(n.el=Lt.createElement(tn(n.h,n.h[0]),this.options)),n);if(((i=this._$AH)==null?void 0:i._$AD)===o)this._$AH.p(r);else{const s=new Va(o,this),a=s.u(this.options);s.p(r),this.T(a),this._$AH=s}}_$AC(e){let i=en.get(e.strings);return i===void 0&&en.set(e.strings,i=new Lt(e)),i}k(e){vi(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let r,n=0;for(const o of e)n===i.length?i.push(r=new lt(this.O(dt()),this.O(dt()),this,this.options)):r=i[n],r._$AI(o),n++;n<i.length&&(this._$AR(r&&r._$AB.nextSibling,n),i.length=n)}_$AR(e=this._$AA.nextSibling,i){var r;for((r=this._$AP)==null?void 0:r.call(this,!1,!0,i);e!==this._$AB;){const n=Gr(e).nextSibling;Gr(e).remove(),e=n}}setConnected(e){var i;this._$AM===void 0&&(this._$Cv=e,(i=this._$AP)==null||i.call(this,e))}}class Ot{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,i,r,n,o){this.type=1,this._$AH=d,this._$AN=void 0,this.element=e,this.name=i,this._$AM=n,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=d}_$AI(e,i=this,r,n){const o=this.strings;let s=!1;if(o===void 0)e=_e(this,e,i,0),s=!pt(e)||e!==this._$AH&&e!==ve,s&&(this._$AH=e);else{const a=e;let c,h;for(e=o[0],c=0;c<o.length-1;c++)h=_e(this,a[r+c],i,c),h===ve&&(h=this._$AH[c]),s||(s=!pt(h)||h!==this._$AH[c]),h===d?e=d:e!==d&&(e+=(h??"")+o[c+1]),this._$AH[c]=h}s&&!n&&this.j(e)}j(e){e===d?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}}class Wa extends Ot{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===d?void 0:e}}class Ra extends Ot{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==d)}}class Ka extends Ot{constructor(e,i,r,n,o){super(e,i,r,n,o),this.type=5}_$AI(e,i=this){if((e=_e(this,e,i,0)??d)===ve)return;const r=this._$AH,n=e===d&&r!==d||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==d&&(r===d||n);n&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var i;typeof this._$AH=="function"?this._$AH.call(((i=this.options)==null?void 0:i.host)??this.element,e):this._$AH.handleEvent(e)}}class Xa{constructor(e,i,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=i,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){_e(this,e)}}const Ja={I:lt},rn=St.litHtmlPolyfillSupport;rn==null||rn(Lt,lt),(St.litHtmlVersions??(St.litHtmlVersions=[])).push("3.3.3");const _a=(t,e,i)=>{const r=(i==null?void 0:i.renderBefore)??e;let n=r._$litPart$;if(n===void 0){const o=(i==null?void 0:i.renderBefore)??null;r._$litPart$=n=new lt(e.insertBefore(dt(),o),o,void 0,i??{})}return n._$AI(t),n};const ht=globalThis;let mt=class extends Je{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var t;const e=super.createRenderRoot();return(t=this.renderOptions).renderBefore??(t.renderBefore=e.firstChild),e}update(t){const e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=_a(e,this.renderRoot,this.renderOptions)}connectedCallback(){var t;super.connectedCallback(),(t=this._$Do)==null||t.setConnected(!0)}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this._$Do)==null||t.setConnected(!1)}render(){return ve}};var nn;mt._$litElement$=!0,mt.finalized=!0,(nn=ht.litElementHydrateSupport)==null||nn.call(ht,{LitElement:mt});const on=ht.litElementPolyfillSupport;on==null||on({LitElement:mt}),(ht.litElementVersions??(ht.litElementVersions=[])).push("4.2.2");const sn={card:"#FFF8EC",outline:"#5A4636",ink:"#4A3828",muted:"#8A7462",page:"#C6E8C4",mint:"#BDE7C8",peach:"#FFCBA8",butter:"#FFE08A",beige:"#E6D8C3",cream:"#FFF8EC",fine:"#7FC77F",watch:"#F2C94C",alert:"#E8655A",sky:"#A9DCF5",skyLight:"#E4F6FD",skyDark:"#2F7FB5",wood:"#C8956A",leaf:"#C8E6A0",leafDark:"#B5DC8A",leafInk:"#3F8A3D",heatInk:"#C25E22",cheek:"#FF9FA8",petal:"#FFB7C5"},el=t=>t.replace(/[A-Z]/g,e=>`-${e.toLowerCase()}`),tl=Object.freeze(Object.fromEntries(Object.entries(sn).map(([t,e])=>[t,Object.freeze({cssVar:`--boberopia-${el(t)}`,fallback:e})])));function x(t){const{cssVar:e,fallback:i}=tl[t];return`var(${e}, ${i})`}const il=Object.freeze({HEAT:{bg:"#F08A4B",text:"#FFFFFF"},WATER:{bg:"#4FA3D9",text:"#FFFFFF"},LEAF:{bg:"#6CB86A",text:"#FFFFFF"},SPARK:{bg:"#F2C94C",text:sn.ink},STONE:{bg:"#A0784F",text:"#FFFFFF"}}),an=Object.freeze({fine:x("fine"),watch:x("watch"),alert:x("alert"),off:x("beige")}),Dt=Object.freeze({ok:"fine",warn:"watch",bad:"alert",off:"off"}),p="#5A4636",U="#4A3828",F="#D9D2C8",A="#BDB4A8",et=x("cheek"),l=t=>Math.round(t*100)/100,v=(t,e,i,r)=>u`<path class="creature-zee" d="M${l(t)} ${l(e)} L${l(t+i)} ${l(e)} L${l(t)} ${l(e+i)} L${l(t+i)} ${l(e+i)}"
    fill="none" style="stroke: ${x("muted")}" stroke-width=${r} stroke-linecap="round"
    stroke-linejoin="round"></path>`,y=(t,e,i=U)=>u`<path d=${t} fill="none" stroke=${i} stroke-width=${e} stroke-linecap="round"
    stroke-linejoin="round"></path>`,L=(t,e,i,r)=>u`<path d="M${l(t)} ${l(e)} q${l(i*.45)} ${l(i*.6)} 0 ${l(i)} q${l(-i*.45)} ${l(-i*.4)} 0 ${l(-i)} Z"
    style="fill: ${x("sky")}" stroke=${p} stroke-width=${r} stroke-linejoin="round"></path>`,jt=(t,e,i,r)=>{const n=l(i*.3);return u`<path d="M${l(t)} ${l(e-i)} L${l(t+n)} ${l(e-n)} L${l(t+i)} ${l(e)} L${l(t+n)} ${l(e+n)}
    L${l(t)} ${l(e+i)} L${l(t-n)} ${l(e+n)} L${l(t-i)} ${l(e)} L${l(t-n)} ${l(e-n)} Z"
    fill="#FFD84D" stroke=${p} stroke-width=${r} stroke-linejoin="round"></path>`},rl=0;function nl(){const t=new Map;let e=[];return{register(i){if(t.has(i.id))throw new Error(`Creature id already registered: ${i.id}`);const r=e.find(n=>n.dexNo===i.dexNo);if(r)throw new Error(`Creature dexNo ${i.dexNo} already taken by ${r.id}`);t.set(i.id,i),e=Object.freeze([...e,i].sort((n,o)=>n.dexNo-o.dexNo))},creatureFor(i){let r,n=0;for(const s of e){const a=s.matches(i);a>n&&(r=s,n=a)}if(r)return r;const o=e.find(s=>s.dexNo===rl);if(!o)throw new Error("No fallback creature (#000) is registered");return o},all:()=>e}}const Ai=nl(),V=t=>{Ai.register(t)},X=t=>Ai.creatureFor(t),le=()=>Ai.all(),ol="#FBE5BE",sl="#E06A5A";function Mi(t,e){const i=3.5*t.k;return u`<g class="creature-eyes">${[-e,e].map(r=>u`<circle cx=${l(t.x+r)} cy=${l(t.y)} r=${l(i)} fill=${U}></circle>
      <circle cx=${l(t.x+r+i*.35)} cy=${l(t.y-i*.35)} r=${l(i*.36)}
        fill="#FFFFFF"></circle>`)}</g>`}const be=(t,e,i=U)=>u`<path d=${t} fill="none" stroke=${i} stroke-width=${e.lw} stroke-linecap="round"
    stroke-linejoin="round"></path>`;function ln(t,e){const{x:i,y:r,k:n}=e,o=9*n,s=r+8*n,a=t==="offline"?d:u`<circle cx=${l(i-16*n)} cy=${l(r+6*n)} r=${l(3.5*n)} style="fill: ${et}"></circle>
          <circle cx=${l(i+16*n)} cy=${l(r+6*n)} r=${l(3.5*n)} style="fill: ${et}"></circle>`;switch(t){case"happy":return u`${a}${Mi(e,o)}
        <path d="M${l(i-6*n)} ${l(s-2*n)} Q${l(i)} ${l(s+7*n)} ${l(i+6*n)} ${l(s-2*n)} Z"
          fill=${sl} stroke=${U} stroke-width=${l(e.lw*.8)} stroke-linejoin="round"></path>`;case"busy":{const c=r-6*n;return u`${a}
        ${be(`M${l(i-o-5*n)} ${l(c-2*n)} L${l(i-o+4*n)} ${l(c+1*n)}`,e)}
        ${be(`M${l(i+o+5*n)} ${l(c-2*n)} L${l(i+o-4*n)} ${l(c+1*n)}`,e)}
        ${Mi(e,o)}
        ${be(`M${l(i-3.5*n)} ${l(s)} L${l(i+3.5*n)} ${l(s)}`,e)}`}case"asleep":{const c=h=>`M${l(h-4*n)} ${l(r)} Q${l(h)} ${l(r+4*n)} ${l(h+4*n)} ${l(r)}`;return u`${a}<g class="creature-eyes">${be(c(i-o),e)}${be(c(i+o),e)}</g>
        <circle cx=${l(i)} cy=${l(s+.5*n)} r=${l(1.8*n)} fill=${U}></circle>`}case"worried":{const c=r-7*n;return u`${a}
        ${be(`M${l(i-o-5*n)} ${l(c+1.5*n)} L${l(i-o+4*n)} ${l(c-2*n)}`,e)}
        ${be(`M${l(i+o+5*n)} ${l(c+1.5*n)} L${l(i+o-4*n)} ${l(c-2*n)}`,e)}
        ${Mi(e,o)}
        ${be(`M${l(i-6*n)} ${l(s+1*n)} q${l(3*n)} ${l(-3*n)} ${l(6*n)} 0 q${l(3*n)} ${l(3*n)} ${l(6*n)} 0`,e)}`}case"offline":{const c=3.2*n,h=f=>`M${l(f-c)} ${l(r-c)} L${l(f+c)} ${l(r+c)} M${l(f+c)} ${l(r-c)} L${l(f-c)} ${l(r+c)}`;return u`<g class="creature-eyes">${be(h(i-o),e)}${be(h(i+o),e)}</g>
        ${be(`M${l(i-4*n)} ${l(s)} L${l(i+4*n)} ${l(s)}`,e)}`}}}function cn(t){return t==="offline"?{brick:F,leaf:A,leafDark:A}:{brick:ol,leaf:x("leaf"),leafDark:x("leafDark")}}const dn=(t,e,i,r)=>u`<path d="M${l(t)} ${l(e)} q${l(i*.45)} ${l(i*.6)} 0 ${l(i)} q${l(-i*.45)} ${l(-i*.4)} 0 ${l(-i)} Z"
    style="fill: ${x("sky")}" stroke=${p} stroke-width=${r} stroke-linejoin="round"></path>`;function al(t){const e=cn(t);return u`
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
    ${ln(t,{x:48,y:40,k:1,lw:2.5})}
    ${t==="asleep"?u`${v(76,14,7,2.5)}${v(85,4,5,2)}`:d}
    ${t==="busy"?dn(81,22,14,2):d}
  `}function ll(t){const e=cn(t);return u`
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
    ${ln(t,{x:16,y:18,k:.66,lw:1.8})}
    ${t==="asleep"?v(25,1,4.5,1.6):d}
    ${t==="busy"?dn(28.5,1,7.5,1.4):d}
  `}const cl={id:"blockle",dexNo:0,name:"Blockle",tag:"STONE",blurb:"Holds the house together, one brick at a time",body:al,head:ll,matches:()=>0};V(cl);const dl="#E06A5A";function Fi(t,e,i=3.5){const r=i*t.k;return u`<g class="creature-eyes">${[-e,e].map(n=>u`<circle cx=${l(t.x+n)} cy=${l(t.y)} r=${l(r)} fill=${U}></circle>
      <circle cx=${l(t.x+n+r*.35)} cy=${l(t.y-r*.35)} r=${l(r*.36)}
        fill="#FFFFFF"></circle>`)}</g>`}const It=(t,e,i)=>{const{y:r,k:n}=t,o=i?4*n:-4*n,s=i?r:r+1.5*n;return y(`M${l(e-4*n)} ${l(s)} Q${l(e)} ${l(s+o)} ${l(e+4*n)} ${l(s)}`,t.lw)},pl=(t,e)=>{const i=3.2*t.k,r=n=>`M${l(n-i)} ${l(t.y-i)} L${l(n+i)} ${l(t.y+i)} M${l(n+i)} ${l(t.y-i)} L${l(n-i)} ${l(t.y+i)}`;return u`<g class="creature-eyes">${y(r(t.x-e),t.lw)}${y(r(t.x+e),t.lw)}</g>`},Ti=(t,e,i)=>{const{x:r,y:n,k:o}=t,s=n-6.5*o,[a,c]=i?[1.5*o,-2*o]:[-2*o,1*o];return u`${y(`M${l(r-e-5*o)} ${l(s+a)} L${l(r-e+4*o)} ${l(s+c)}`,t.lw)}
    ${y(`M${l(r+e+5*o)} ${l(s+a)} L${l(r+e-4*o)} ${l(s+c)}`,t.lw)}`},ul=(t,e,i=et)=>u`${[-e,e].map(r=>u`<circle cx=${l(t.x+r)} cy=${l(t.y+5.5*t.k)} r=${l(3.3*t.k)}
        style="fill: ${i}"></circle>`)}`;function hl(t,e,i,r){const{x:n,k:o}=e,s=y(`M${l(n-3.5*o)} ${l(i)} L${l(n+3.5*o)} ${l(i)}`,e.lw),a=u`<path d="M${l(n-5.5*o)} ${l(i-2*o)} Q${l(n)} ${l(i+6.5*o)} ${l(n+5.5*o)} ${l(i-2*o)} Z"
    fill=${dl} stroke=${U} stroke-width=${l(e.lw*.8)} stroke-linejoin="round"></path>`,c=u`<ellipse cx=${l(n)} cy=${l(i+.5*o)} rx=${l(1.9*o)} ry=${l(2.2*o)}
    fill=${U}></ellipse>`;switch(t){case"happy":return r.smile==="line"?y(`M${l(n-4*o)} ${l(i-1*o)} Q${l(n)} ${l(i+3.5*o)} ${l(n+4*o)} ${l(i-1*o)}`,e.lw):a;case"busy":return r.busy==="joy"?a:r.busy==="oh"?c:s;case"asleep":return u`<circle cx=${l(n)} cy=${l(i+.5*o)} r=${l(1.7*o)} fill=${U}></circle>`;case"worried":return y(`M${l(n-5*o)} ${l(i+1*o)} q${l(2.5*o)} ${l(-2.5*o)} ${l(5*o)} 0 q${l(2.5*o)} ${l(2.5*o)} ${l(5*o)} 0`,e.lw);case"offline":return s}}function z(t,e,i={}){const r=(i.dx??9)*e.k,n=e.y+(i.my??8)*e.k,o=t==="offline"?d:ul(e,(i.cheekDx??16)*e.k,i.cheekColor),s=i.noMouth?d:hl(t,e,n,i);let a,c=d;switch(t){case"happy":a=Fi(e,r);break;case"busy":i.busy==="joy"?a=u`<g class="creature-eyes">${It(e,e.x-r,!1)}${It(e,e.x+r,!1)}</g>`:(a=Fi(e,r,i.busy==="oh"?3.9:3.5),i.busy!=="oh"&&(c=Ti(e,r,!1)));break;case"asleep":a=u`<g class="creature-eyes">${It(e,e.x-r,!0)}${It(e,e.x+r,!0)}</g>`;break;case"worried":a=Fi(e,r),c=Ti(e,r,!0);break;case"offline":a=pl(e,r);break}return u`${o}${c}${a}${s}`}const Te={cardType:3,domain:2,icon:1,idWord:.5,catchAll:.25};function ml(t,e){return`-${t}-`.includes(`-${e}-`)}function pn(t){const e=t.indexOf(".");return t.slice(e+1).toLowerCase().split(/[_.-]+/).filter(i=>i!=="")}function ee(t,e){var i,r,n,o,s;const a=t.cardType;if(a&&(i=e.cardTypes)!=null&&i.some(h=>a.endsWith(`-${h}`)))return Te.cardType;if(t.domain&&(r=e.domains)!=null&&r.includes(t.domain)||t.deviceClass&&(n=e.deviceClasses)!=null&&n.includes(t.deviceClass))return Te.domain;const c=(o=t.icon)==null?void 0:o.slice(t.icon.indexOf(":")+1).toLowerCase();if(c&&(s=e.icons)!=null&&s.some(h=>ml(c,h)))return Te.icon;if(t.entityId&&e.idWords){const h=pn(t.entityId);if(e.idWords.some(f=>h.includes(f)))return Te.idWord}return 0}const fl="#FFB38A",bl="#FFD6B8",gl="#FF8F3F",Bt="#CFC6BC",un=t=>t==="offline"?{body:F,lid:F,drawer:A}:{body:fl,lid:bl,drawer:gl};function yl(t){const e=un(t);return u`
    ${t==="busy"?u`<g class="fryble-steam">${y("M40 18 q-4.5 -4 0 -8 q4.5 -4 0 -8",2.5,Bt)}${y("M56 18 q4.5 -4 0 -8 q-4.5 -4 0 -8",2.5,Bt)}</g>`:d}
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
  `}function wl(t){const e=un(t);return u`
    ${t==="busy"?u`${y("M5 8 q-2.5 -2.5 0 -5",1.6,Bt)}${y("M27 8 q2.5 -2.5 0 -5",1.6,Bt)}`:d}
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
  `}const $l={idWords:["cook","fryer","fry","oven","airfryer"],icons:["pot-steam","pot-mix","chef-hat","fryer","stove","toaster-oven","oven","microwave","kettle","grill","food"]},hn=new Set(["finished","done","complete"]),xl={id:"fryble",dexNo:1,name:"Fryble",tag:"HEAT",blurb:"Wakes up at the smell of fries",body:yl,head:wl,matches:t=>ee(t,$l),say:({state:t,name:e})=>t!==void 0&&hn.has(t.toLowerCase())?`${e}: all done, come and get it`:null};V(xl);const kl="#A9D8F2",vl="#E4F3FC",Cl="#5DB7E8",Al="#7FBEE3",mn=t=>t==="offline"?{body:F,cloud:F,water:A,foot:A}:{body:kl,cloud:vl,water:Cl,foot:Al};function Ml(t,e){const i=e==null?void 0:e.tank;return i!==void 0&&!Number.isNaN(i)?Math.min(1,Math.max(0,i)):t==="worried"?1:.3}const Pt=(t,e,i,r,n)=>u`<path d="M${l(t)} ${l(e)} q${l(i*.45)} ${l(i*.6)} 0 ${l(i)} q${l(-i*.45)} ${l(-i*.4)} 0 ${l(-i)} Z"
    fill=${n} stroke=${p} stroke-width=${r} stroke-linejoin="round"></path>`;function Fl(t,e){const i=mn(t),r=l(14*Ml(t,e));return u`
    <rect class="creature-foot-a" x="35" y="59" width="10" height="8" rx="4" fill=${i.foot}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="59" width="10" height="8" rx="4" fill=${i.foot}
      stroke=${p} stroke-width="2"></rect>
    ${t==="happy"?u`<g class="dampling-sip" opacity="0">${Pt(16,40,10,2,i.water)}</g>`:d}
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
    ${r>0?u`<rect x="39.5" y=${l(57-r)} width="17" height=${r} rx="2.5" fill=${i.water}></rect>`:d}
    ${z(t,{x:48,y:30,k:.8,lw:2.5},{dx:9,my:7.5,cheekDx:14.5,busy:"oh"})}
    ${t==="busy"?u`<g class="dampling-drops">
        <g>${Pt(17,34,7,1.5,i.water)}</g>
        <g>${Pt(77,40,6,1.5,i.water)}</g>
        <g>${Pt(21,48,5,1.5,i.water)}</g>
      </g>`:d}
    ${t==="asleep"?u`${v(72,8,7,2.5)}${v(82,.5,5,2)}`:d}
    ${t==="worried"?L(75,20,13,2):d}
  `}function Tl(t){const e=mn(t);return u`
    <circle cx="9.5" cy="8.5" r="5" fill=${e.cloud} stroke=${p} stroke-width="1.8"></circle>
    <circle cx="16.5" cy="5.5" r="5.5" fill=${e.cloud} stroke=${p} stroke-width="1.8"></circle>
    <circle cx="23" cy="9" r="4.5" fill=${e.cloud} stroke=${p} stroke-width="1.8"></circle>
    <rect x="4" y="9" width="24" height="22" rx="8" fill=${e.body} stroke=${p}
      stroke-width="2"></rect>
    <rect x="11" y="25" width="10" height="4" rx="1.5" fill=${e.water}></rect>
    ${z(t,{x:16,y:16.5,k:.6,lw:1.7},{dx:9,my:6.5,cheekDx:14,busy:"oh"})}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29.5,10,6.5,1.2):d}
  `}const El={idWords:["dehumid","dehumidifier","dryer","humid","humidifier","tank"],domains:["humidifier"],deviceClasses:["humidifier","dehumidifier","humidity","moisture"],icons:["air-humidifier","dehumidifier","humidifier","water-percent","cup-water","water-alert"]},Ll=t=>t===!0||typeof t=="string"&&["true","on"].includes(t.trim().toLowerCase()),zl={id:"dampling",dexNo:2,name:"Dampling",tag:"WATER",blurb:"Drinks the damp out of the air",body:Fl,head:Tl,matches:t=>ee(t,El),say:({state:t,attrs:e,name:i})=>Ll(e==null?void 0:e.tank_full)||(t==null?void 0:t.toLowerCase())==="full"?`${i}: my tank is full`:null};V(zl);const Sl="#9ED9B8",Nl="#5FAE86",Ol="#7FC77F",Dl="#B8E6A8",jl="#7DBF9C",qt="#7FC2A8",Ei="#D2CCC5",fn=t=>t==="offline"?{body:F,grille:A,leaf:A,leafLight:F,foot:A}:{body:Sl,grille:Nl,leaf:Ol,leafLight:Dl,foot:jl},bn=(t,e,i,r,n)=>u`<g transform="translate(${e} ${i}) scale(${r})">
    <g class="breezle-sprout">
    <path d="M0 0 C-2 -8 3 -15 12 -15 C11 -6 6 -1 0 0 Z" fill=${t.leaf} stroke=${p}
      stroke-width=${n/r} stroke-linejoin="round"></path>
    <path d="M0 0 C-5 -6 -12 -6 -15 -1 C-9 2 -4 2 0 0 Z" fill=${t.leafLight} stroke=${p}
      stroke-width=${n/r} stroke-linejoin="round"></path>
    </g>
  </g>`;function Il(t){const e=fn(t);return u`
    ${t==="worried"?u`<circle cx="14" cy="34" r="6" fill=${Ei}></circle><circle cx="20" cy="27" r="4.5" fill=${Ei}></circle><circle cx="82" cy="44" r="5.5" fill=${Ei}></circle>`:d}
    ${t==="busy"?u`${y("M8 30 Q15 25 22 30",2.5,qt)}${y("M5 41 Q12 36 19 41",2.5,qt)}${y("M77 32 Q84 27 91 32",2.5,qt)}${y("M80 43 Q87 38 94 43",2.5,qt)}`:d}
    <ellipse class="creature-foot-a" cx="39" cy="62.5" rx="6" ry="4.5" fill=${e.foot}
      stroke=${p} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="57" cy="62.5" rx="6" ry="4.5" fill=${e.foot}
      stroke=${p} stroke-width="2"></ellipse>
    ${t==="happy"?u`<path class="breezle-seed" opacity="0" d="M0 0 Q1 -7 9 -7 Q9 0 0 0 Z" fill=${e.foot} stroke=${p} stroke-width="2"></path>`:d}
    ${bn(e,48,18,1,2.5)}
    <circle cx="48" cy="40" r="22.5" fill=${e.body} stroke=${p} stroke-width="3"></circle>
    ${t==="offline"?d:u`<path d="M33 30 Q36 24 42 22" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.75"></path>`}
    <circle cx="48" cy="53" r="6.5" fill="none" stroke=${e.grille} stroke-width="2.2"></circle>
    <circle cx="48" cy="53" r="2.6" fill="none" stroke=${e.grille} stroke-width="2.2"></circle>
    ${z(t,{x:48,y:36,k:.85,lw:2.5},{dx:9,my:7,cheekDx:15.5,busy:"joy",smile:"line"})}
    ${t==="happy"?u`${jt(16,30,6,1.5)}${jt(81,22,4.5,1.5)}`:d}
    ${t==="asleep"?u`${v(74,12,7,2.5)}${v(84,3,5,2)}`:d}
    ${t==="worried"?L(75,18,12,2):d}
  `}function Bl(t){const e=fn(t);return u`
    ${bn(e,16,7.5,.5,1.5)}
    <circle cx="16" cy="18.5" r="12.5" fill=${e.body} stroke=${p} stroke-width="2"></circle>
    <circle cx="16" cy="27" r="2.4" fill="none" stroke=${e.grille} stroke-width="1.4"></circle>
    ${z(t,{x:16,y:17,k:.58,lw:1.7},{dx:9,my:6.5,cheekDx:15,busy:"joy",smile:"line"})}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29,3,6.5,1.2):d}
  `}const Pl={idWords:["purifier","purify","fan","air"],cardTypes:["fan"],domains:["fan","air_quality"],deviceClasses:["aqi","pm1","pm25","pm10","volatile_organic_compounds"],icons:["air-purifier","air-filter","fan","weather-windy","windsock","leaf"]},ql=10,Hl=t=>typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):NaN,Ul={id:"breezle",dexNo:3,name:"Breezle",tag:"LEAF",blurb:"Keeps the air fresh and the leaves happy",body:Il,head:Bl,matches:t=>ee(t,Pl),say:({state:t,attrs:e,name:i})=>Hl(e==null?void 0:e.filter_life)<ql||t!=null&&t.toLowerCase().includes("filter")?`${i}: time for a new filter`:null};V(Ul);const Ql="#B5DC8A",Gl="#8FBF68",Zl="#A6D67A",Yl=x("petal"),Vl=22,Wl=38;function Rl(t){const e=t===void 0||Number.isNaN(t)?1:Math.min(1,Math.max(0,t));return l(-29*(1-e))||0}const gn=t=>t==="offline"?{body:F,segment:A,head:F,tip:A}:{body:Ql,segment:Gl,head:Zl,tip:Yl},Ye=t=>`fill: ${t}`,ce=(t,e,i=U)=>u`<path d=${t} fill="none" stroke=${i} stroke-width=${e} stroke-linecap="round"
    stroke-linejoin="round"></path>`,yn=()=>u`<g class="creature-eyes">${[-6,6].map(t=>u`<circle cx=${t} cy="-2" r="3.2" fill=${U}></circle>
      <circle cx=${t+1.1} cy="-3.1" r="1.1" fill="#FFFFFF"></circle>`)}</g>`,Kl=t=>u`<g class="creature-eyes">${[-6,6].map(e=>u`<circle cx=${e} cy="-2" r="4" fill="#FFFFFF" stroke=${U}
        stroke-width=${l(t*.5)}></circle>
      <circle cx=${e+1.6} cy="-1.6" r="2.3" fill=${U}></circle>`)}</g>`;function Xl(t,e){const i=t==="offline"?d:u`<circle cx="-11.5" cy="4.5" r="2.8" style=${Ye(et)}></circle>
          <circle cx="11.5" cy="4.5" r="2.8" style=${Ye(et)}></circle>`;switch(t){case"happy":return u`${i}${yn()}${ce("M-4 5 Q0 9.5 4 5",e)}`;case"busy":return u`${i}${Kl(e)}
        <ellipse cx="0.5" cy="7" rx="1.8" ry="2" fill=${U}></ellipse>`;case"asleep":return u`${i}<g class="creature-eyes">${ce("M-9.5 -2 Q-6 1.5 -2.5 -2",e)}${ce("M2.5 -2 Q6 1.5 9.5 -2",e)}</g>
        <circle cx="0" cy="6.5" r="1.6" fill=${U}></circle>`;case"worried":return u`${i}
        ${ce("M-10.5 -6.5 L-3 -9.5",l(e*.85))}${ce("M10.5 -6.5 L3 -9.5",l(e*.85))}
        ${yn()}${ce("M-3.5 6.5 L3.5 6.5",e)}`;case"offline":{const r=n=>`M${n-2.8} -4.8 L${n+2.8} 0.8 M${n+2.8} -4.8 L${n-2.8} 0.8`;return u`<g class="creature-eyes">${ce(r(-6),e)}${ce(r(6),e)}</g>${ce("M-3.5 6.5 L3.5 6.5",e)}`}}}function Jl(t,e,i,r){const n=t==="worried",o=n?"M-7 -15 Q-12 -23 -19 -21 M7 -15 Q12 -23 19 -21":"M-7 -15 Q-8.5 -22 -12 -27 M7 -15 Q8.5 -22 12 -27",s=n?[[-19.5,-20.5],[19.5,-20.5]]:[[-12,-28],[12,-28]];return u`${ce(o,i,p)}
    ${s.map(([a,c])=>u`<circle cx=${a} cy=${c} r="3.2" style=${Ye(e.tip)} stroke=${p}
          stroke-width=${r}></circle>`)}`}function wn(t,e,i){const r=gn(t);return u`<g class="rollipede-feelers">${Jl(t,r,i,l(e*.67))}</g>
    <circle cx="0" cy="0" r="17" style=${Ye(r.head)} stroke=${p}
      stroke-width=${e}></circle>
    ${t==="offline"?d:u`<path d="M-11 -9 Q-8 -13 -3 -14" fill="none" stroke="#FFFFFF" stroke-width=${i} stroke-linecap="round" opacity="0.7"></path>`}
    ${Xl(t,i)}`}const _l=u`<style>
  @media (prefers-reduced-motion: no-preference) {
    .rollipede-segments {
      transition: transform 600ms ease-out;
    }
  }
</style>`;function ec(t,e){const i=gn(t),r=Rl(t==="asleep"?0:e==null?void 0:e.unroll),n=(o,s)=>u`<rect class="creature-foot-${s}" x=${o} y="51" width="7" height="8"
      rx="2.5" style=${Ye(i.segment)} stroke=${p} stroke-width="2"></rect>`;return u`${_l}
    <g class="rollipede-segments" style=${`transform: translateX(${r}px)`}>
      ${t==="busy"?ce("M92.5 33 L95 33 M91.5 40 L95 40 M92.5 47 L95 47",2,p):d}
      ${n(41,"a")}${n(53,"b")}${n(71,"a")}
      <rect x="34" y="26" width="41" height="26" rx="13" style=${Ye(i.body)} stroke=${p}
        stroke-width="3"></rect>
      <path d="M47.5 27.5 L47.5 50.5 M55.5 27.5 L55.5 50.5" stroke=${i.segment} stroke-width="2.5"
        stroke-linecap="round"></path>
      <circle cx="75" cy="39" r="14" style=${Ye(i.body)} stroke=${p}
        stroke-width="3"></circle>
      <path d="M75 39.5 a2.2 2.2 0 1 1 2.2 2.2 a5 5 0 0 1 -5.4 -5.6 a8 8 0 0 1 9.4 -6.4"
        fill="none" stroke=${i.segment} stroke-width="2.5" stroke-linecap="round"></path>
    </g>
    <g transform="translate(${Vl} ${Wl})">${wn(t,3,2.5)}</g>
    ${t==="asleep"?u`${v(64,14,7,2.5)}${v(75,4,5,2)}`:d}
  `}const Li=.6;function tc(t){return u`<g transform="translate(16 20) scale(${Li})">
      ${wn(t,l(2/Li),l(1.6/Li))}
    </g>
    ${t==="asleep"?v(26,6.5,4,1.6):d}
    ${t==="busy"?ce("M1 12 L4 12 M0.5 16 L4 16",1.4,p):d}`}const ic={id:"rollipede",dexNo:4,name:"Rollipede",tag:"STONE",blurb:"Curls up when the sun gets too bright",body:ec,head:tc,matches:t=>{var e;return t.domain==="cover"||(e=t.cardType)!=null&&e.endsWith("-covers")?3:0}};V(ic);const rc="#CDB8F0",nc="#B9A6DF",oc="#E8DDFA",sc="#FFB347",ac="#6FA8DC",lc="#3E3450",$n="#FF5A5F",xn=t=>t==="offline"?{body:F,tuft:A,belly:F,beak:A,lens:F,rim:A}:{body:rc,tuft:nc,belly:oc,beak:sc,lens:ac,rim:lc};function cc(t,e,i){const{x:r,y:n,k:o,lw:s}=i,a=10*o,c=r-a,h=r+a,f=7.5*o,b=8.5*o,w=T=>y(`M${l(T-4.5*o)} ${l(n)} Q${l(T)} ${l(n+4.5*o)} ${l(T+4.5*o)} ${l(n)}`,s),g=T=>{const R=3.2*o;return y(`M${l(T-R)} ${l(n-R)} L${l(T+R)} ${l(n+R)} M${l(T+R)} ${l(n-R)} L${l(T-R)} ${l(n+R)}`,s)},k=u`<circle cx=${l(c)} cy=${l(n)} r=${l(f)} fill="#FFFFFF" stroke=${p}
    stroke-width=${l(s*.8)}></circle>`,E=u`<circle cx=${l(h)} cy=${l(n)} r=${l(b)} fill=${e.rim} stroke=${p}
    stroke-width=${l(s*.8)}></circle>`,Z=u`${E}
    <circle cx=${l(h)} cy=${l(n)} r=${l(5*o)} fill=${e.lens}></circle>
    <circle cx=${l(h)} cy=${l(n)} r=${l(2.2*o)} fill=${e.rim}></circle>
    <circle cx=${l(h+2.4*o)} cy=${l(n-2.4*o)} r=${l(1.5*o)} fill="#FFFFFF"></circle>`,Y=u`${E}
    <circle cx=${l(h)} cy=${l(n)} r=${l(6*o)} fill=${e.tuft}></circle>`,Q=T=>u`<circle cx=${l(c+.5*o)} cy=${l(n+.5*o)} r=${l(T*o)} fill=${U}></circle>
      <circle cx=${l(c+1.6*o)} cy=${l(n-.8*o)} r=${l(1.2*o)} fill="#FFFFFF"></circle>`;switch(t){case"happy":case"worried":return u`<g class="creature-eyes">${k}<g class="hootle-pupil">${Q(3.6)}</g>${Z}</g>`;case"busy":return u`<g class="creature-eyes">${k}${Q(2.6)}${Z}</g>`;case"asleep":return u`<g class="creature-eyes">${w(c)}${Y}${w(h)}</g>`;case"offline":return u`<g class="creature-eyes">${k}${g(c)}${Y}${g(h)}</g>`}}function kn(t,e,i){const{x:r,y:n,k:o}=i,s=n+9*o,a=t==="offline"?d:u`${[-1,1].map(f=>u`<circle cx=${l(r+f*17*o)} cy=${l(n+8.5*o)} r=${l(3*o)}
              style="fill: ${et}"></circle>`)}`,c=t==="worried"?Ti({x:r,y:n-2.5*o,k:o,lw:i.lw},10*o,!0):d,h=u`<path d="M${l(r-3.8*o)} ${l(s-2*o)} L${l(r+3.8*o)} ${l(s-2*o)} L${l(r)} ${l(s+3.5*o)} Z"
    fill=${e.beak} stroke=${p} stroke-width=${l(i.lw*.8)} stroke-linejoin="round"></path>`;return u`${a}${c}${cc(t,e,i)}${h}`}function dc(t){const e=xn(t),i=t==="happy"||t==="busy";return u`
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
    ${kn(t,e,{x:48,y:33,k:1,lw:2.5})}
    </g></g>
    ${i?u`<circle cx="80" cy="12" r="4" fill=${$n} stroke=${p} stroke-width="2"></circle>`:d}
    ${t==="busy"?y("M74 25 Q78 33 74 41 M79 22 Q85 33 79 44",2.2,e.lens):d}
    ${t==="asleep"?u`${v(75,12,7,2.5)}${v(85,3,5,2)}`:d}
    ${t==="worried"?L(78,18,12,2):d}
  `}function pc(t){const e=xn(t);return u`
    <path d="M6.5 11 L4 1.5 L12.5 7 Z" fill=${e.tuft} stroke=${p} stroke-width="1.8"
      stroke-linejoin="round"></path>
    <path d="M25.5 11 L28 1.5 L19.5 7 Z" fill=${e.tuft} stroke=${p} stroke-width="1.8"
      stroke-linejoin="round"></path>
    <ellipse cx="16" cy="18" rx="13.5" ry="12.5" fill=${e.body} stroke=${p}
      stroke-width="2"></ellipse>
    ${kn(t,e,{x:16,y:15.5,k:.62,lw:1.6})}
    ${t==="happy"||t==="busy"?u`<circle cx="28.5" cy="27" r="2.3" fill=${$n} stroke=${p} stroke-width="1.2"></circle>`:d}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29.5,12,6,1.2):d}
  `}const uc={cardTypes:["camera","gallery"],domains:["camera","image"],icons:["cctv","camera","webcam","video","doorbell-video","eye"]},hc={id:"hootle",dexNo:5,name:"Hootle",tag:"SPARK",blurb:"Keeps watch at night, one eye always open",body:dc,head:pc,matches:t=>ee(t,uc)};V(hc);const mc="#FFE08A",fc="#FFF2C2",bc="#E9C85A",gc="#FF9E8A",yc="#A9B8CC",wc="#9ED9B8",$c="#D9CFC4",vn=t=>t==="offline"?{base:F,dome:F,bumper:A,light:A,puck:A,slit:F}:{base:mc,dome:fc,bumper:bc,light:gc,puck:yc,slit:U};function Ht(t,e,i,r,n){const o=[0,1,2,3,4,5].map(s=>{const a=Math.PI/3*s+Math.PI/6;return`M${e} ${i} L${l(e+Math.cos(a)*r)} ${l(i+Math.sin(a)*r)}`}).join(" ");return u`${y(o,n,p)}<circle cx=${e} cy=${i} r=${l(r*.32)} fill=${t.light}
    stroke=${p} stroke-width=${l(n*.7)}></circle>`}function xc(t){const e=vn(t);return u`
    ${t==="asleep"?u`<rect x="8" y="63" width="80" height="7" rx="3.5" fill=${wc} stroke=${p} stroke-width="2.5"></rect>`:d}
    ${t==="busy"?u`<g class="scuttlebot-dust" fill=${$c}>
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
    <g class="scuttlebot-brush">${Ht(e,19,60,7.5,2.2)}</g>
    <g class="scuttlebot-brush">${Ht(e,77,60,7.5,2.2)}</g>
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
  `}function kc(t){const e=vn(t);return u`
    <ellipse cx="16" cy="24" rx="14.5" ry="6" fill=${e.base} stroke=${p} stroke-width="2"></ellipse>
    <rect x="11.5" y="8.5" width="9" height="6" rx="1.8" fill=${e.puck} stroke=${p}
      stroke-width="1.6"></rect>
    <path d="M3.5 23.5 C3.5 11.5 28.5 11.5 28.5 23.5 Z" fill=${e.dome} stroke=${p}
      stroke-width="2" stroke-linejoin="round"></path>
    ${Ht(e,5,28,3.6,1.3)}${Ht(e,27,28,3.6,1.3)}
    ${z(t,{x:16,y:18,k:.52,lw:1.6},{dx:11,my:6.5,cheekDx:19,busy:"focus"})}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29.5,5,6.5,1.2):d}
  `}const vc=new Set(["error","problem"]),Cc={cardTypes:["vacuum"],domains:["vacuum","lawn_mower"],icons:["robot-vacuum","robot-mower","robot","vacuum","broom"]},Ac={id:"scuttlebot",dexNo:6,name:"Scuttlebot",tag:"STONE",blurb:"Collects every crumb it can find",body:xc,head:kc,matches:t=>ee(t,Cc),say:({state:t,name:e})=>t!==void 0&&vc.has(t)?`${e}: I'm stuck, can you help?`:null};V(Ac);const Mc="#C9A083",Fc="#F4E1CC",Tc="#F08A4B",Ec="#FFCBA8",Lc="#FFF8EC",zc="#FF9FA8",Sc="#F7B8B0",Nc="#E8655A",Oc="#F4A270",Cn=t=>t==="offline"?{fur:F,belly:F,hat:A,cuff:F,pom:F,nose:A,paw:F,mercury:A}:{fur:Mc,belly:Fc,hat:Tc,cuff:Ec,pom:Lc,nose:zc,paw:Sc,mercury:Nc};function Dc(t){const e=Cn(t);return u`
    ${t==="busy"?u`<g class="thermole-heat">${y("M12 52 q-3 -4 0 -8 q3 -4 0 -8 q-3 -4 0 -8 M20 48 q-3 -4 0 -8 q3 -4 0 -8",2.5,Oc)}</g>`:d}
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
  `}function jc(t){const e=Cn(t);return u`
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
  `}const Ic={cardTypes:["setpoint"],domains:["climate","water_heater"],deviceClasses:["temperature"],icons:["thermometer","thermostat","radiator","heat-wave","heating-coil","snowflake","fire","air-conditioner","hvac","water-boiler"]},Bc={id:"thermole",dexNo:7,name:"Thermole",tag:"HEAT",blurb:"Keeps every room just the right warm",body:Dc,head:jc,matches:t=>ee(t,Ic)};V(Bc);const Pc="#FFD0DA",qc="#E8C46A",Hc="#F2C94C",Uc="#E79AAE",Qc="#E7A2B3",zi="#F2C94C",An=t=>t==="offline"?{body:F,prong:A,bolt:A,cord:A,foot:A}:{body:Pc,prong:qc,bolt:Hc,cord:Uc,foot:Qc},Gc=(t,e,i,r,n)=>u`<path transform="translate(${e} ${i}) scale(${r})" d="M2 0 L-5 9 L0 9 L-2 17 L6 6 L1 6 L3 0 Z"
    fill=${t.bolt} stroke=${p} stroke-width=${n/r} stroke-linejoin="round"></path>`;function Zc(t){const e=An(t),i=t==="happy"||t==="busy";return u`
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
    ${Gc(e,48,47,.75,2)}
    <g class="plugsy-face">${z(t,{x:48,y:33,k:.85,lw:2.5},{dx:9,my:6.5,cheekDx:14.5,busy:"oh"})}</g>
    ${i?u`<g class="plugsy-grin" opacity="0">
          ${y("M35 34 q3.5 -6 8 0 M53 34 q4.5 -6 8 0",2.2)}
          <path d="M42 39 Q48 49 54 39 Z" fill="#E06A5A" stroke=${p} stroke-width="1.7"></path>
          <ellipse cx="35" cy="39" rx="3" ry="1.9" fill="#F38691"></ellipse>
          <ellipse cx="61" cy="39" rx="3" ry="1.9" fill="#F38691"></ellipse>
        </g>`:d}
    ${i?u`${y("M30 12 L25 9 M31 6 L28 2 M66 12 L71 9 M65 6 L68 2",2.2,zi)}`:d}
    </g>
    </g>
    ${i?u`<path class="plugsy-heart" opacity="0" d="M78 20 C75 18 70 14 74 11 Q77 9 79 12 Q82 9 85 12 C88 16 81 20 78 22 Z"
          fill="#F38691" stroke=${p} stroke-width="1.6" stroke-linejoin="round"></path>`:d}
    ${i?u`<g class="plugsy-idle-static" opacity="0" fill="#FFE26D" stroke=${p}
          stroke-width="1.2" stroke-linejoin="round">
          <path d="M33 8 L25 13 L30 14 L27 21 L38 12 L32 12 Z"></path>
          <path d="M64 2 L74 8 L70 9 L76 15 L64 11 L68 8 Z"></path>
        </g>`:d}
    ${t==="busy"?y("M24 18 L19 17 M72 18 L77 17",2.2,zi):d}
    ${t==="asleep"?u`${v(74,12,7,2.5)}${v(84,3,5,2)}`:d}
    ${t==="worried"?L(20,20,12,2):d}
  `}function Yc(t){const e=An(t);return u`
    <rect x="10" y="0.8" width="4" height="9" rx="1.2" fill=${e.prong} stroke=${p} stroke-width="1.5"></rect>
    <rect x="18" y="0.8" width="4" height="9" rx="1.2" fill=${e.prong} stroke=${p} stroke-width="1.5"></rect>
    <rect x="3.5" y="8" width="25" height="22.5" rx="8" fill=${e.body} stroke=${p}
      stroke-width="2"></rect>
    ${z(t,{x:16,y:16.5,k:.6,lw:1.7},{dx:9,my:6.5,cheekDx:14,busy:"oh"})}
    ${t==="happy"||t==="busy"?y("M7 4 L4 2 M25 4 L28 2",1.4,zi):d}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29.5,8,6.5,1.2):d}
  `}const Vc={cardTypes:["switchboard"],domains:["switch","input_boolean"],deviceClasses:["outlet","power","energy"],icons:["power-plug","power-socket","toggle-switch","light-switch","electric-switch","flash","lightning-bolt"]},Wc={id:"plugsy",dexNo:8,name:"Plugsy",tag:"SPARK",blurb:"Flips things on with a happy little fizz",body:Zc,head:Yc,matches:t=>ee(t,Vc)};V(Wc);const Rc="#A9DC9A",Mn="#5E9F4E",Kc="#7FC46E",Xc="#FFF8EC",Jc="#E8655A",_c="#B8A898",ed="#FFF0C2",Fn=t=>t==="offline"?{bean:F,frond:A,leaf:A,window:F,red:A}:{bean:Rc,frond:Mn,leaf:Kc,window:Xc,red:Jc};function Tn(t,e){const i=e==null?void 0:e.value;return i!==void 0&&!Number.isNaN(i)?Math.min(1,Math.max(0,i)):t==="worried"?.92:t==="asleep"||t==="offline"?.08:.5}const Ut=(t,e,i,r)=>{const n=Math.PI*(1-r);return[l(t+Math.cos(n)*i),l(e-Math.sin(n)*i)]};function En(t,e,i,r,n,o,s){const a=[0,.25,.5,.75,1].map(g=>{const[k,E]=Ut(e,i,r*.72,g),[Z,Y]=Ut(e,i,r*.92,g);return`M${k} ${E} L${Z} ${Y}`}).join(" "),[c,h]=Ut(e,i,r*.84,.75),[f,b]=Ut(e,i,r*.84,1),w=l(e-r*.78);return u`${s?y(a,l(o*.6),_c):d}
    <path d="M${c} ${h} A${l(r*.84)} ${l(r*.84)} 0 0 1 ${f} ${b}" fill="none"
      stroke=${t.red} stroke-width=${l(o*1.1)} stroke-linecap="round"></path>
    <g class="peeplet-needle" style=${`transform-origin: ${e}px ${i}px; transform: rotate(${l(n*180)}deg)`}>
      ${y(`M${e} ${i} H${w}`,o,U)}
    </g>
    <circle cx=${e} cy=${i} r=${l(o*.95)} fill=${U}></circle>`}const Qt=(t,e,i,r,n,o,s="")=>{const a=u`<path transform="translate(${e} ${i}) rotate(${n})"
    d="M${-r/2} 0 Q0 ${l(-r*.42)} ${r/2} 0 Q0 ${l(r*.42)} ${-r/2} 0 Z" fill=${t}
    stroke=${p} stroke-width=${o} stroke-linejoin="round"></path>`;return s?u`<g class=${s}>${a}</g>`:a},Ln=(t,e,i,r,n)=>u`<g transform="translate(${e} ${i}) scale(${r})">
    ${y("M0 0 C-1 -7 1 -13 7 -15 C12 -16.5 15 -12.5 12.5 -9.5 C10.5 -7.5 7.5 -9 8.5 -11.5",n/r,p)}
    ${y("M0 0 C-1 -7 1 -13 7 -15 C12 -16.5 15 -12.5 12.5 -9.5 C10.5 -7.5 7.5 -9 8.5 -11.5",l(n/r*.45),t.frond)}
  </g>`;function td(t,e){const i=Fn(t);return u`
    ${Qt(i.leaf,38,64,13,-12,2,"creature-foot-a")}
    ${Qt(i.leaf,58,64,13,12,2,"creature-foot-b")}
    ${Qt(i.leaf,19.5,45,11,-35,2)}
    ${Qt(i.leaf,76.5,45,11,35,2,"peeplet-count")}
    <g class="peeplet-frond">${Ln(i,47,21,1,3)}</g>
    <ellipse cx="48" cy="42" rx="27" ry="21.5" fill=${i.bean} stroke=${p} stroke-width="3"></ellipse>
    ${t==="offline"?d:u`<path d="M28 31 Q31 25.5 37 23.5" fill="none" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="0.75"></path>`}
    <path d="M31 57 L31 50 A17 17 0 0 1 65 50 L65 57 Q65 59 63 59 L33 59 Q31 59 31 57 Z"
      fill=${i.window} stroke=${p} stroke-width="2.5" stroke-linejoin="round"></path>
    ${En(i,48,55,14,Tn(t,e),2.2,!0)}
    ${z(t,{x:48,y:30,k:.68,lw:2.3},{dx:11,my:5.2,cheekDx:21,busy:"oh",smile:"line"})}
    ${t==="busy"?y("M82 24 Q86 28 82 32 M87 20 Q93 28 87 36",2.2,Mn):d}
    ${t==="asleep"?u`${v(72,9,6.5,2.3)}${v(82,1.5,4.5,1.8)}`:d}
    ${t==="worried"?L(79,22,11,2):d}
  `}function id(t){const e=Fn(t);return u`
    ${Ln(e,16,7,.42,1.6)}
    <circle cx="16" cy="18.5" r="12.5" fill=${e.bean} stroke=${p} stroke-width="2"></circle>
    <path d="M7 16 A9 9 0 0 1 25 16 Z" fill=${t==="offline"?e.window:ed} stroke=${p} stroke-width="1.5"
      stroke-linejoin="round"></path>
    ${En(e,16,16,8,Tn(t),1.4,!1)}
    ${z(t,{x:16,y:21,k:.48,lw:1.5},{dx:10,my:5.5,cheekDx:18,busy:"oh",smile:"line"})}
    ${t==="asleep"?v(26.5,.5,4,1.5):d}
    ${t==="worried"?L(29.5,4,6,1.2):d}
  `}const rd={cardTypes:["gauges"],domains:["input_number","number","counter"],icons:["gauge","speedometer","chart","counter","sine-wave","information","numeric"]},nd=new Set(["sensor","binary_sensor"]),od=t=>Math.max(ee(t,rd),t.domain!==void 0&&nd.has(t.domain)?Te.catchAll:0),sd={id:"peeplet",dexNo:9,name:"Peeplet",tag:"LEAF",blurb:"Peeks at every number in the garden",body:td,head:id,matches:od};V(sd);const ad="#FFE08A",zn="#F2DDA6",ld="#F4C3E2",cd="#E9A8D2",dd="#FFF6E2",pd="#FFF3B8",ud="#E9A8D2",Sn=t=>{if(t==="offline")return{body:F,wing:F,wingLow:A,collar:F,glow:A,feeler:A};const e=t==="happy"||t==="busy";return{body:e?ad:zn,wing:ld,wingLow:cd,collar:dd,glow:e?pd:zn,feeler:ud}},hd=t=>t?u`<circle cx="48" cy="40" r="31" fill="#FFF0A8" opacity="0.45"></circle>
      <circle cx="48" cy="40" r="24" fill="#FFE68A" opacity="0.35"></circle>`:d;function md(t){const e=Sn(t),i=t==="happy"||t==="busy";return u`
    <g class="glowmoth-body-aura">${hd(i)}</g>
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
    ${i?u`${jt(86,50,4.5,1.5)}${jt(10,46,3.5,1.5)}`:d}
    ${t==="busy"?y("M48 66 L48 70 M36 64 L33 67 M60 64 L63 67",2,"#F2C94C"):d}
    ${t==="asleep"?u`${v(74,9,6,2.2)}${v(83,2,4.5,1.8)}`:d}
    ${t==="worried"?L(68,36,11,2):d}
  `}function fd(t){const e=Sn(t);return u`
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
  `}const bd={idWords:["light","lights","lamp","bulb","led","lantern"],domains:["light"],icons:["lightbulb","lamp","lamps","ceiling-light","floor-lamp","desk-lamp","led-strip","led-strip-variant","string-lights","track-light","wall-sconce","lava-lamp","outdoor-lamp","coach-lamp","chandelier"]},gd={id:"glowmoth",dexNo:10,name:"Glowmoth",tag:"SPARK",blurb:"Glows softly wherever a lamp is on",body:md,head:fd,matches:t=>ee(t,bd)};V(gd);const yd="#A9B6CA",wd="#5E6B82",$d="#E6ECF4",xd="#F2B8C6",kd="#56627A",vd="#76839B",Cd="#6E7B93",Nn=t=>t==="offline"?{fur:F,mask:A,muzzle:F,earIn:A,rack:A,bay:F,ring:A}:{fur:yd,mask:wd,muzzle:$d,earIn:xd,rack:kd,bay:vd,ring:Cd},On=t=>{switch(t){case"happy":return"#7FC77F";case"busy":return"#F2C94C";case"worried":return"#E8655A";default:return null}},Dn=(t,e,i,r,n)=>{const o=8.5*r;return u`<path d="M${l(e-19*r)} ${l(i-1*r)} Q${l(e-12*r)} ${l(i-8*r)} ${l(e)} ${l(i-3*r)}
      Q${l(e+12*r)} ${l(i-8*r)} ${l(e+19*r)} ${l(i-1*r)} Q${l(e+14*r)} ${l(i+7*r)} ${l(e)} ${l(i+3*r)}
      Q${l(e-14*r)} ${l(i+7*r)} ${l(e-19*r)} ${l(i-1*r)} Z"
      fill=${t.mask} stroke=${p} stroke-width=${n} stroke-linejoin="round"></path>
    ${[-o,o].map(s=>u`<circle cx=${l(e+s)} cy=${l(i)} r=${l(5.2*r)} fill="#FFFFFF"></circle>`)}`};function Ad(t){const e=Nn(t),i=On(t),r=[41,48,55].map((n,o)=>u`<g class="rackoon-bay"><rect x="38" y=${n} width="20" height="5" rx="1.5" fill=${e.bay}></rect>
      <circle class="rackoon-led" cx="54.5" cy=${n+2.5} r="1.5"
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
    <g class="rackoon-trays">${r}</g>
    <circle cx="31" cy="11" r="7" fill=${e.fur} stroke=${p} stroke-width="3"></circle>
    <circle cx="65" cy="11" r="7" fill=${e.fur} stroke=${p} stroke-width="3"></circle>
    <circle cx="31" cy="11" r="3.5" fill=${e.earIn}></circle>
    <circle cx="65" cy="11" r="3.5" fill=${e.earIn}></circle>
    <ellipse cx="48" cy="23" rx="22" ry="15" fill=${e.fur} stroke=${p} stroke-width="3"></ellipse>
    ${Dn(e,48,21,1,2)}
    <ellipse cx="48" cy="30" rx="7" ry="4.5" fill=${e.muzzle}></ellipse>
    <ellipse cx="48" cy="27" rx="2.2" ry="1.6" fill=${p}></ellipse>
    ${z(t,{x:48,y:21,k:.78,lw:2.3},{dx:11,my:11.5,cheekDx:21,busy:"focus",smile:"line"})}
    ${t==="busy"?y("M20 40 L14 40 M21 46 L13 46 M20 52 L14 52",2.2,"#F2C94C"):d}
    ${t==="asleep"?u`${v(72,6,7,2.5)}${v(82,-1,5,2)}`:d}
    ${t==="worried"?L(18,14,12,2):d}
  `}function Md(t){const e=Nn(t),i=On(t);return u`
    <circle cx="6" cy="7" r="4.8" fill=${e.fur} stroke=${p} stroke-width="1.8"></circle>
    <circle cx="26" cy="7" r="4.8" fill=${e.fur} stroke=${p} stroke-width="1.8"></circle>
    <circle cx="6" cy="7" r="2.2" fill=${e.earIn}></circle>
    <circle cx="26" cy="7" r="2.2" fill=${e.earIn}></circle>
    <ellipse cx="16" cy="18" rx="14.5" ry="12.5" fill=${e.fur} stroke=${p} stroke-width="2"></ellipse>
    ${Dn(e,16,16,.72,1.4)}
    <ellipse cx="16" cy="24" rx="5" ry="3.4" fill=${e.muzzle}></ellipse>
    <ellipse cx="16" cy="21.8" rx="1.6" ry="1.2" fill=${p}></ellipse>
    ${z(t,{x:16,y:16,k:.56,lw:1.5},{dx:11,my:12,cheekDx:21,busy:"focus",smile:"line"})}
    ${i?u`<circle cx="27.5" cy="27" r="2.3" fill=${i} stroke=${p} stroke-width="1.2"></circle>`:d}
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(3,16,6,1.2):d}
  `}const Fd={idWords:["server","docker","container","containers","nas","cpu","disk","host"],cardTypes:["docker-table"],icons:["server","docker","database","harddisk","nas","cpu-64-bit","memory","console"]},Td={id:"rackoon",dexNo:11,name:"Rackoon",tag:"STONE",blurb:"Keeps every little box humming in its rack",body:Ad,head:Md,matches:t=>ee(t,Fd)};V(Td);const Ed="#86D9CE",Ld="#4FB5A8",zd="#D8F4EF",Sd="#F3FBFA",jn=t=>t==="offline"?{body:F,dark:A,belly:F,dish:F}:{body:Ed,dark:Ld,belly:zd,dish:Sd},Gt=(t,e,i,r,n,o,s,a)=>u`${y(`M${i} ${r} Q${l(i+e*s*.2)} ${l(o+s)} ${n} ${l(o+s*.35)}`,a,p)}
    <g transform="rotate(${e*30} ${n} ${o})">
      <path d="M${l(n-s)} ${o} A${s} ${l(s*.75)} 0 0 0 ${l(n+s)} ${o} Z" fill=${t.dish}
        stroke=${p} stroke-width=${a} stroke-linejoin="round"></path>
      <ellipse cx=${n} cy=${o} rx=${s} ry=${l(s*.28)} fill=${t.dark} stroke=${p}
        stroke-width=${l(a*.8)}></ellipse>
      ${y(`M${n} ${o} L${n} ${l(o-s*.55)}`,l(a*.8),p)}
      <circle cx=${n} cy=${l(o-s*.6)} r=${l(s*.2)} fill=${t.dish} stroke=${p}
        stroke-width=${l(a*.6)}></circle>
    </g>`;function Nd(t){const e=jn(t),i=t==="happy"||t==="busy",r=t==="worried";return u`
    <rect class="creature-foot-a" x="34" y="58" width="11" height="8" rx="4" fill=${e.dark}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="51" y="58" width="11" height="8" rx="4" fill=${e.dark}
      stroke=${p} stroke-width="2"></rect>
    <g class="wiffle-dish-left">${Gt(e,-1,36,28,24,13,8,2.5)}</g>
    <g class="wiffle-dish-right">${Gt(e,1,60,28,72,13,8,2.5)}</g>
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
    ${r?y("M42 17 Q48 12 54 17",2.8,e.dark):d}
    ${t==="busy"?y("M11 4 Q7 12 11 20 M85 4 Q89 12 85 20",2.4,e.dark):d}
    ${t==="asleep"?u`${v(80,36,7,2.5)}${v(88,29,5,2)}`:d}
    ${t==="worried"?L(84,30,12,2):d}
  `}function Od(t){const e=jn(t),i=t==="happy"||t==="busy";return u`
    ${Gt(e,-1,10,13,5,6,4.5,1.4)}
    ${Gt(e,1,22,13,27,6,4.5,1.4)}
    <path d="M1.5 24 C1.5 14 8 11 16 11 C24 11 30.5 14 30.5 24 C30.5 29 24 31 16 31 C8 31 1.5 29 1.5 24 Z"
      fill=${e.body} stroke=${p} stroke-width="2" stroke-linejoin="round"></path>
    ${z(t,{x:16,y:20.5,k:.6,lw:1.7},{dx:10,my:7,cheekDx:16,busy:"joy"})}
    ${i?y("M12.5 7.5 Q16 4.5 19.5 7.5 M10 4 Q16 -0.5 22 4",1.7,e.dark):d}
    ${t==="worried"?y("M12.5 7.5 Q16 4.5 19.5 7.5",1.7,e.dark):d}
    ${t==="asleep"?v(24,.5,4,1.5):d}
    ${t==="worried"?L(29.5,12,6.5,1.2):d}
  `}const Dd=new Set(["off","disconnected","down"]),jd={idWords:["wifi","wan","lan","uplink","internet","network","router","ping","vpn","wireguard","wg","peer","peers"],cardTypes:["uplink","wg-peers"],deviceClasses:["connectivity"],icons:["wifi","wifi-strength-4","lan","lan-connect","lan-disconnect","router","router-wireless","router-network","access-point","access-point-network","network","ethernet","vpn","web","earth","cloud-check","ip-network"]},Id={id:"wiffle",dexNo:12,name:"Wiffle",tag:"WATER",blurb:"Listens for every little signal in the air",body:Nd,head:Od,matches:t=>ee(t,jd),say:({state:t,name:e})=>t!==void 0&&Dd.has(t.toLowerCase())?`${e}: I lost the connection`:null};V(Id);const Bd="#E9BE5C",Pd="#C99A3A",qd="#F6D77E",Hd="#FFF8EC",Ud="#C99A3A",In=t=>t==="offline"?{body:F,dark:A,bell:F,dial:"#ECE7E0",key:A}:{body:Bd,dark:Pd,bell:qd,dial:Hd,key:Ud},Bn=(t,e,i,r,n)=>{let o="";for(let s=0;s<12;s+=1){const a=s*Math.PI/6,c=s%3===0?i*.78:i*.86;o+=`M${l(t+Math.sin(a)*c)} ${l(e-Math.cos(a)*c)} L${l(t+Math.sin(a)*i)} ${l(e-Math.cos(a)*i)} `}return y(o.trim(),r,n)},Zt=(t,e,i,r,n,o)=>u`<path d="M${l(e-r)} ${l(i+n*r*.25)} A${r} ${r} 0 0 1 ${l(e+r)} ${l(i-n*r*.25)} Z"
    fill=${t.bell} stroke=${p} stroke-width=${o} stroke-linejoin="round"></path>`;function Qd(t){const e=In(t),i=t==="busy"||t==="worried";return u`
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
    <g class="tockle-bell">${Zt(e,31,16,10,-1,3)}</g>
    <g class="tockle-bell">${Zt(e,65,16,10,1,3)}</g>
    <circle cx="48" cy="38" r="25" fill=${e.body} stroke=${p} stroke-width="3"></circle>
    <circle cx="48" cy="38" r="19" fill=${e.dial} stroke=${p} stroke-width="2.5"></circle>
    ${Bn(48,38,17,1.8,e.dark)}
    ${t==="offline"?d:u`<path d="M30 24 Q33 19 39 16" fill="none" stroke="#FFFFFF"
      stroke-width="2.5" stroke-linecap="round" opacity="0.8"></path>`}
    ${z(t,{x:48,y:37,k:.8,lw:2.4},{dx:8,my:7,cheekDx:12,busy:"oh"})}
    ${i?y("M17 8 L13 4 M15 15 L9 14 M79 8 L83 4 M81 15 L87 14",2.4,e.dark):d}
    ${t==="asleep"?u`${v(78,52,7,2.5)}${v(87,45,5,2)}`:d}
    ${t==="worried"?L(16,30,12,2):d}
  `}function Gd(t){const e=In(t);return u`
    ${Zt(e,7,7.5,5.2,-1,1.6)}
    ${Zt(e,25,7.5,5.2,1,1.6)}
    <circle cx="16" cy="18" r="13.5" fill=${e.body} stroke=${p} stroke-width="2"></circle>
    <circle cx="16" cy="18" r="10.5" fill=${e.dial} stroke=${p} stroke-width="1.5"></circle>
    ${Bn(16,18,9.5,1.1,e.dark)}
    ${z(t,{x:16,y:17.5,k:.5,lw:1.5},{dx:8,my:7,cheekDx:12,busy:"oh"})}
    ${t==="busy"||t==="worried"?y("M2 14 L0.5 13 M30 14 L31.5 13",1.3,e.dark):d}
    ${t==="asleep"?v(27,.5,4,1.5):d}
    ${t==="worried"?L(29.5,19,6.5,1.2):d}
  `}const Zd={idWords:["timer","countdown","clock","stopwatch"],cardTypes:["clock","countdown"],domains:["timer"],icons:["clock","alarm-check","alarm-snooze","alarm-multiple","alarm-plus","timer","timer-sand","av-timer","hourglass","calendar-clock","progress-clock"]},Yd={id:"tockle",dexNo:13,name:"Tockle",tag:"STONE",blurb:"Counts every minute and rings right on time",body:Qd,head:Gd,matches:t=>ee(t,Zd)};V(Yd);const Vd="#EE7466",Pn="#C9564A",Wd="#FFF1E0",Rd="#FFF1E0",Kd="#8A5A48",qn=t=>t==="offline"?{shell:F,dark:A,face:"#ECE7E0",arrow:"#ECE7E0",leg:A}:{shell:Vd,dark:Pn,face:Wd,arrow:Rd,leg:Kd},Hn=(t,e,i,r,n)=>{const o=-Math.PI*.3,s=Math.PI*1.15,a=(h,f=i)=>`${l(t+Math.cos(h)*f)} ${l(e+Math.sin(h)*f)}`,c=i*.55;return u`${y(`M${a(o)} A${i} ${i} 0 1 1 ${a(s)}`,r,n)}
    <path d="M${a(o,i-c)} L${a(o,i+c)} L${a(o-.75)} Z" fill=${n}
      stroke=${n} stroke-width=${l(r*.5)} stroke-linejoin="round"></path>`},Yt=(t,e,i,r,n)=>{const o=t+i*7*r,s=e-9*r;return u`${y(`M${l(t)} ${l(e)} Q${l(t+i*1*r)} ${l(s)} ${l(o)} ${l(s)}`,n,p)}
    ${y(`M${l(o-i*2.5*r)} ${l(s-2.5*r)} L${l(o)} ${l(s)} L${l(o-i*2.5*r)} ${l(s+2.5*r)}`,n,p)}`};function Xd(t){const e=qn(t),i=t==="busy";return u`
    ${y("M30 50 L20 54 M31 57 L23 63 M66 50 L76 54 M65 57 L73 63",3,e.leg)}
    <rect class="creature-foot-a" x="34" y="59" width="10" height="8" rx="4" fill=${e.leg}
      stroke=${p} stroke-width="2"></rect>
    <rect class="creature-foot-b" x="52" y="59" width="10" height="8" rx="4" fill=${e.leg}
      stroke=${p} stroke-width="2"></rect>
    <ellipse cx="48" cy="45" rx="23" ry="18" fill=${e.shell} stroke=${p} stroke-width="3"></ellipse>
    ${y("M48 30 L48 62",2.5,p)}
    <g class="rebootle-shell-arrow">${Hn(48,49,7.5,3,e.arrow)}</g>
    ${t==="offline"?d:u`<ellipse cx="33" cy="40" rx="3" ry="5" fill="#FFFFFF" opacity="0.6"></ellipse>`}
    <g class="rebootle-tuck">
    ${Yt(42,14,-1,1,2.5)}${Yt(54,14,1,1,2.5)}
    <circle cx="48" cy="26" r="14" fill=${e.face} stroke=${p} stroke-width="3"></circle>
    ${z(t,{x:48,y:25,k:.75,lw:2.3},{dx:8,my:6.5,cheekDx:12.5,busy:"focus"})}
    </g>
    ${i?y("M16 34 Q12 44 16 54 M80 34 Q84 44 80 54 M10 38 Q7 44 10 50 M86 38 Q89 44 86 50",2.2,e.dark):d}
    ${t==="asleep"?u`${v(70,8,7,2.5)}${v(80,1,5,2)}`:d}
    ${t==="worried"?L(68,12,12,2):d}
  `}function Jd(t){const e=qn(t);return u`
    <path d="M2 31 Q2 20 16 20 Q30 20 30 31 Z" fill=${e.shell} stroke=${p} stroke-width="1.8"
      stroke-linejoin="round"></path>
    ${Yt(12.5,8,-1,.6,1.5)}${Yt(19.5,8,1,.6,1.5)}
    <circle cx="16" cy="17" r="11" fill=${e.face} stroke=${p} stroke-width="2"></circle>
    ${z(t,{x:16,y:16.5,k:.55,lw:1.6},{dx:8,my:6.5,cheekDx:12.5,busy:"focus"})}
    <g class="rebootle-arrow">${Hn(26.5,26.5,2.6,1.4,t==="offline"?A:Pn)}</g>
    ${t==="asleep"?v(26,.5,4,1.5):d}
    ${t==="worried"?L(29,7,6.5,1.2):d}
  `}const _d={idWords:["restart","reboot","reload","script","automation","routine"],cardTypes:["restart-button"],domains:["script","automation"],icons:["restart","reload","refresh","power-cycle","power","backup-restore","script","script-text","play-circle","gesture-tap-button","button-pointer","cog-play"]},ep=new Set(["button","input_button"]),tp=t=>Math.max(ee(t,_d),t.domain!==void 0&&ep.has(t.domain)?Te.catchAll:0),ip={id:"rebootle",dexNo:14,name:"Rebootle",tag:"LEAF",blurb:"Happy to go round and try it all again",body:Xd,head:Jd,matches:tp};V(ip);const rp="#FBF1E4",np="#9DAEEA",op="#7287D6",sp="#4A3828",ap="#FFFDF7",lp="#E79AAE",Un=t=>t==="offline"?{body:"#ECE7E0",feather:F,featherDark:A,tip:A,scroll:"#ECE7E0",nose:A}:{body:rp,feather:np,featherDark:op,tip:sp,scroll:ap,nose:lp},Si=(t,e,i,r,n,o,s)=>{const a=Math.sin(r),c=-Math.cos(r),h=-c,f=a,b=(k,E)=>`${l(e+a*n*k+h*o*E)} ${l(i+c*n*k+f*o*E)}`,w=`M${b(.08,0)} C${b(.3,1.35)} ${b(.95,1.2)} ${b(1,0)} C${b(.95,-1.2)} ${b(.3,-1.35)} ${b(.08,0)} Z`,g=`M${b(.55,.98)} L${b(.5,.55)} M${b(.72,-.85)} L${b(.66,-.45)}`;return u`<path d=${w} fill=${t.feather} stroke=${p} stroke-width=${s}
      stroke-linejoin="round"></path>
    ${y(g,s*.7,p)}
    ${y(`M${b(0,0)} L${b(.9,0)}`,s*.7,t.featherDark)}`},Qn=(t,e,i,r,n)=>u`${[-1.15,1.15,-.58,.58,0].map(o=>Si(t,e,i,o,(o===0?37:Math.abs(o)<1?35:31)*r,7.5*r,n))}`;function cp(t){const e=Un(t);return u`
    <g class="quillow-fan">${Qn(e,48,40,1,2.5)}</g>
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
      <g class="quillow-pen">${Si(e,40,56,.72,18,3.9,1.7)}</g></g>`:d}
    ${y(t==="happy"?"M40 50 L56 50":t==="busy"?"M40 51 L56 51 M40 55 L48 55":"M40 51 L56 51 M40 55 L53 55",1.6,e.featherDark)}
    ${t==="busy"?u`${y("M50 55 q1.5 -2 3 0 t3 0",1.6,e.tip)}
      <circle cx="74" cy="58" r="2" fill=${e.tip}></circle>`:d}
    ${t==="happy"?u`<g class="react-part quillow-quill" opacity="0">
          ${Si(e,56,55,.62,18,3.9,1.7)}
        </g>`:d}
    ${t==="asleep"?u`${v(76,34,7,2.5)}${v(86,27,5,2)}`:d}
    ${t==="worried"?L(72,34,12,2):d}
  `}function dp(t){const e=Un(t);return u`
    ${Qn(e,16,19,.5,1.4)}
    <circle cx="16" cy="19.5" r="11.5" fill=${e.body} stroke=${p} stroke-width="2"></circle>
    <path d="M14.5 22.3 L17.5 22.3 L16 24.4 Z" fill=${e.nose} stroke=${p} stroke-width="1"
      stroke-linejoin="round"></path>
    ${z(t,{x:16,y:18.5,k:.55,lw:1.6},{dx:9,my:10,cheekDx:14.5,busy:"focus",smile:"line"})}
    ${t==="asleep"?v(27,15,4,1.5):d}
    ${t==="worried"?L(29.5,17,6.5,1.2):d}
  `}const pp={idWords:["log","logbook","history","journal","notes","note","events","diary"],cardTypes:["event-log"],domains:["todo","input_text"],icons:["history","notebook","note","note-text","text-box","clipboard-text","format-list-bulleted","book-open","feather","fountain-pen","pencil","message-text"]},up={id:"quillow",dexNo:15,name:"Quillow",tag:"LEAF",blurb:"Writes down every little thing that happens",body:cp,head:dp,matches:t=>ee(t,pp)};V(up);const Gn=["xmas","christmas"],Zn="M16 0.9 L17.7 4.3 L21.5 4.8 L18.8 7.5 L19.4 11.2 L16 9.5 L12.6 11.2 L13.2 7.5 L10.5 4.8 L14.3 4.3 Z",hp=[{x:8,y:28,colour:"#FF526A",glass:"#A64C58"},{x:24,y:24,colour:"#FFCE46",glass:"#BC9752"},{x:10,y:14,colour:"#56F2A5",glass:"#4E947B"}];function mp(t){const e=t==="happy"||t==="busy";return u`<path d="M4.5 26 Q11 32 23 25 Q29 21 21 20 Q12 19 9 14 Q9 12 15 10"
      fill="none" stroke=${t==="offline"?A:"#477357"} stroke-width="1.1" stroke-linecap="round"></path>
    ${hp.map(({x:i,y:r,colour:n,glass:o},s)=>u`<g class="treekachu-bulb">
      <circle cx=${i} cy=${r} r="2.25" fill=${t==="offline"?A:o}
        stroke=${p} stroke-width=".85"></circle>
      ${e?u`<circle class="treekachu-bulb-lit" cx=${i} cy=${r} r="2.05" fill=${n}></circle>`:d}
      ${t==="asleep"&&s===1?u`<circle class="treekachu-nightlight" cx=${i} cy=${r} r="2" fill=${n} opacity=".45"></circle>`:d}
      <circle cx=${i-.55} cy=${r-.65} r=".55" fill="#FFF6DD" opacity=".8"></circle>
    </g>`)}`}function Yn(t){const e=t==="offline",i=t==="happy"||t==="busy",r=e?F:"#83CA91",n=e?A:i?"#FFE268":"#D9C893";return u`<g class="treekachu-canopy" ?data-treekachu-awake=${i} transform=${t==="asleep"?"translate(0 3) scale(1 0.9)":d}>
    <path d="M16 7 L22 13 L25 13 L23 17 L29 23 L24 23 L30 29 Q16 34 2 29 L8 23
      L3 23 L10 17 L7 15 L11 14 Z"
      fill=${r} stroke=${p} stroke-width="1.7" stroke-linejoin="round"></path>
    ${mp(t)}
    ${i?u`<circle class="treekachu-halo" cx="16" cy="5.5" r="6" fill="#FFE487" opacity="0"></circle>`:d}
    <g class="treekachu-star">
    <path d=${Zn} fill=${e?A:"#BCAB83"} stroke=${p} stroke-width="1.2" stroke-linejoin="round"></path>
    ${i?u`<path class="treekachu-star-lit" d=${Zn} fill="#FFE568"></path>
      <path class="treekachu-star-rays" d="M7.8 4.3 l-2 -.8 M8.7 8.5 l-2.1 1 M24.2 4.3 l2 -.8 M23.3 8.5 l2.1 1"
        fill="none" stroke="#D79121" stroke-width="1.3" stroke-linecap="round" opacity="0"></path>`:d}
    </g>
    <g class="treekachu-face">${z(t,{x:16,y:18.5,k:.57,lw:1.4},{cheekDx:11,cheekColor:n,smile:"line"})}</g>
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
  </g>`}function fp(t){const e=t==="offline"?A:"#A87452";return u`
    <ellipse class="creature-foot-a" cx="36" cy="61" rx="8" ry="5"
      fill=${e} stroke=${p} stroke-width="2"></ellipse>
    <ellipse class="creature-foot-b" cx="60" cy="61" rx="8" ry="5"
      fill=${e} stroke=${p} stroke-width="2"></ellipse>
    <g class="treekachu-idle-trunk">
      <g transform="translate(18 2) scale(1.875)">${Yn(t)}</g>
    </g>
    ${t==="asleep"?u`${v(73,15,7,2.3)}${v(83,6,5,1.8)}`:d}
  `}const bp={id:"treekachu",dexNo:16,name:"Treekachu",tag:"SPARK",blurb:"Collects stray sparks to light its star",body:fp,head:Yn,matches:({entityId:t,icon:e,domain:i})=>{const r=(e==null?void 0:e.slice(e.indexOf(":")+1).toLowerCase().split("-"))??[];return t&&pn(t).some(n=>Gn.includes(n))||r.some(n=>Gn.includes(n))?i==="switch"||i==="light"?Te.domain+Te.idWord:Te.idWord:0}};V(bp);const Vt={ATTRIBUTE:1,CHILD:2,ELEMENT:6},ft=t=>(...e)=>({_$litDirective$:t,values:e});let bt=class{constructor(t){}get _$AU(){return this._$AM._$AU}_$AT(t,e,i){this._$Ct=t,this._$AM=e,this._$Ci=i}_$AS(t,e){return this.update(t,e)}update(t,e){return this.render(...e)}};const Vn="important",gp=" !"+Vn,H=ft(class extends bt{constructor(t){var e;if(super(t),t.type!==Vt.ATTRIBUTE||t.name!=="style"||((e=t.strings)==null?void 0:e.length)>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(t){return Object.keys(t).reduce((e,i)=>{const r=t[i];return r==null?e:e+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(t,[e]){const{style:i}=t.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(const r of this.ft)e[r]==null&&(this.ft.delete(r),r.includes("-")?i.removeProperty(r):i[r]=null);for(const r in e){const n=e[r];if(n!=null){this.ft.add(r);const o=typeof n=="string"&&n.endsWith(gp);r.includes("-")||o?i.setProperty(r,o?n.slice(0,-11):n,o?Vn:""):i[r]=n}}return ve}}),yp=500,wp=10,Wn="data-bober-own-action";function De(t,e){t.dispatchEvent(new CustomEvent("hass-more-info",{bubbles:!0,composed:!0,detail:{entityId:e}}))}function Rn(t,e,i){const r=i==="tap"?e.tap_action:e.hold_action;!r||r.action==="none"||t.dispatchEvent(new CustomEvent("hass-action",{bubbles:!0,composed:!0,detail:{config:e,action:i}}))}class Kn{constructor(e){this.el=null,this.timer=null,this.pressed=!1,this.held=!1,this.suppress=!1,this.startX=0,this.startY=0,this.captured=null,this.onDown=i=>{i.isPrimary&&(this.cancel(),this.held=!1,this.suppress=!1,!(i.button>0||this.isOwnAction(i)||this.isDisabled())&&(this.pressed=!0,this.startX=i.clientX,this.startY=i.clientY,this.capture(i),this.options.hasHold()&&(this.timer=setTimeout(()=>{this.timer=null,this.held=!0,this.suppress=!0,this.options.onAction("hold")},yp))))},this.onMove=i=>{!this.pressed||!i.isPrimary||this.movedTooFar(i)&&this.cancel()},this.onUp=i=>{if(!this.pressed||!i.isPrimary)return;const r=!this.held&&!this.movedTooFar(i);this.cancel(),r&&this.options.onAction("tap")},this.onCancel=i=>{i.isPrimary&&this.cancel()},this.onLostCapture=()=>{this.cancel()},this.onClick=i=>{this.suppress&&(this.suppress=!1,i.preventDefault(),i.stopPropagation())},this.onContextMenu=i=>{!this.held&&!this.pressed||(i.preventDefault(),i.stopPropagation())},this.onKeyDown=i=>{i.target!==this.el||i.repeat||this.isDisabled()||i.key!=="Enter"&&i.key!==" "||(i.preventDefault(),this.options.onAction("tap"))},this.options=e}get element(){return this.el}attach(e){if(e===this.el)return;this.cancel();const i=this.el;i&&(i.removeEventListener("pointerdown",this.onDown),i.removeEventListener("pointermove",this.onMove),i.removeEventListener("pointerup",this.onUp),i.removeEventListener("pointercancel",this.onCancel),i.removeEventListener("lostpointercapture",this.onLostCapture),i.removeEventListener("click",this.onClick,!0),i.removeEventListener("contextmenu",this.onContextMenu,!0),i.removeEventListener("keydown",this.onKeyDown)),this.el=e,e&&(e.addEventListener("pointerdown",this.onDown),e.addEventListener("pointermove",this.onMove),e.addEventListener("pointerup",this.onUp),e.addEventListener("pointercancel",this.onCancel),e.addEventListener("lostpointercapture",this.onLostCapture),e.addEventListener("click",this.onClick,!0),e.addEventListener("contextmenu",this.onContextMenu,!0),e.addEventListener("keydown",this.onKeyDown))}isOwnAction(e){for(const i of e.composedPath()){if(i===this.el)return!1;if(i instanceof Element&&i.hasAttribute(Wn))return!0}return!1}isDisabled(){var e;return((e=this.el)==null?void 0:e.matches(":disabled"))??!1}cancel(){var e;this.timer!==null&&clearTimeout(this.timer),this.timer=null,this.pressed=!1;const i=this.captured;if(this.captured=null,i!==null)try{(e=this.el)==null||e.releasePointerCapture(i)}catch{}}capture(e){var i;try{(i=this.el)==null||i.setPointerCapture(e.pointerId),this.captured=e.pointerId}catch{}}movedTooFar(e){return Math.hypot(e.clientX-this.startX,e.clientY-this.startY)>wp}}class $p{constructor(e,{getTarget:i,onAction:r,isInteractive:n,hasHold:o}){this.getTarget=i,this.isInteractive=n??(()=>!0),this.tracker=new Kn({onAction:r,hasHold:o??(()=>!0)}),e.addController(this)}hostConnected(){this.sync()}hostUpdated(){this.sync()}hostDisconnected(){this.tracker.attach(null)}sync(){this.tracker.attach(this.getTarget());const e=this.tracker.element;e&&(this.isInteractive()?(e.getAttribute("tabindex")!=="0"&&e.setAttribute("tabindex","0"),e.getAttribute("role")!=="button"&&e.setAttribute("role","button")):(e.removeAttribute("tabindex"),e.removeAttribute("role")))}}const Ni=3e4,Wt=new Map;function xp(t,e=Ni){let i=Wt.get(e);if(!i){const n=new Set;i={timer:setInterval(()=>{for(const o of[...n])o()},e),listeners:n},Wt.set(e,i)}const r=i;return r.listeners.add(t),()=>{r.listeners.delete(t),r.listeners.size===0&&Wt.get(e)===r&&(clearInterval(r.timer),Wt.delete(e))}}class kp{constructor(e,i){this.connected=!1,this.period=null,this.unsubscribe=null,this.host=e,this.getPeriod=i,e.addController(this)}hostConnected(){this.connected=!0,this.sync()}hostUpdated(){this.sync()}hostDisconnected(){this.connected=!1,this.sync()}sync(){var e;const i=this.connected?this.getPeriod():null,r=i!==null&&Number.isFinite(i)&&i>0?i:null;r!==this.period&&((e=this.unsubscribe)==null||e.call(this),this.unsubscribe=null,this.period=r,r!==null&&(this.unsubscribe=xp(()=>this.host.requestUpdate(),r)))}}const Oi=class extends mt{constructor(){super(...arguments),this.actionController=new $p(this,{getTarget:()=>{var e;return((e=this.shadowRoot)==null?void 0:e.querySelector("ha-card"))??null},onAction:e=>this.handleAction(e),isInteractive:()=>this.hasActions(),hasHold:()=>this.hasHold()}),this.clock=new kp(this,()=>this.cardConfig?this.tickMs():null)}get config(){if(!this.cardConfig)throw new Error("setConfig() has not been called yet");return this.cardConfig}get maybeConfig(){return this.cardConfig}setConfig(e){if(e.fill!==void 0&&typeof e.fill!="boolean")throw new Error("fill must be true or false");this.validateConfig(e),this.cardConfig={...e}}validateConfig(e){}watchedEntities(){return this.config.entity?[this.config.entity]:[]}tickMs(){return null}requestUpdate(...e){e[0]===void 0&&(this.forcedUpdate=!0),super.requestUpdate(...e)}shouldUpdate(e){const i=this.forcedUpdate===!0;if(this.forcedUpdate=!1,!this.cardConfig)return!1;if(i||e.size===0)return!0;for(const o of e.keys())if(o!=="hass")return!0;if(!e.has("hass"))return!0;const r=e.get("hass"),n=this.hass;return!r||!n?!0:this.watchedEntities().some(o=>r.states[o]!==n.states[o])}fillsCell(){return!0}willUpdate(e){var i;super.willUpdate(e);const r=(i=this.cardConfig)==null?void 0:i.fill;this.toggleAttribute("data-bober-fill",r??this.fillsCell())}stateObj(...e){var i;const r=e.length===0?this.config.entity:e[0];return r?(i=this.hass)==null?void 0:i.states[r]:void 0}cardClass(){return""}cardStyle(){return{}}render(){const e=`bober-card ${this.hasActions()?"hold":""} ${this.cardClass()}`,i=this.cardStyle();return Object.keys(i).length?m`<ha-card class=${e} style=${H(i)}>${this.renderBody()}</ha-card>`:m`<ha-card class=${e}>${this.renderBody()}</ha-card>`}defaultActions(){return{}}getCardSize(){return 2}getGridOptions(){return{columns:6,rows:"auto"}}mergedActions(){const e=this.config,i={entity:this.config.entity,...this.defaultActions()};return e.tap_action&&(i.tap_action=e.tap_action),e.hold_action&&(i.hold_action=e.hold_action),i}hasActions(){if(!this.cardConfig)return!1;const{tap_action:e,hold_action:i}=this.mergedActions();return[e,i].some(r=>!!r&&r.action!=="none")}hasHold(){if(!this.cardConfig)return!1;const{hold_action:e}=this.mergedActions();return!!e&&e.action!=="none"}handleAction(e){this.cardConfig&&Rn(this,this.mergedActions(),e)}};Oi.styles=[],Oi.properties={hass:{attribute:!1},cardConfig:{state:!0}};let j=Oi;const I=(t="entity")=>({name:t,selector:{entity:{}}}),$=(t,{multiline:e=!1}={})=>({name:t,selector:{text:e?{multiline:!0}:{}}}),tt=(t="icon")=>({name:t,selector:{icon:{}}}),Ce=(t,e={})=>({name:t,selector:{number:{mode:"box",...e}}}),Rt=t=>({name:t,selector:{boolean:{}}}),gt=(t,e)=>({name:t,selector:{select:{mode:"dropdown",options:e}}}),Ae=t=>({name:t,selector:{ui_action:{}}}),Xn={warn:"Warn threshold",bad:"Bad threshold",invert:"Invert thresholds",icon_anim:"Icon animation",tap_action:"Tap action",hold_action:"Hold action"};function B(t){if(Xn[t.name])return Xn[t.name];const e=t.name.replace(/_/g," ");return e.charAt(0).toUpperCase()+e.slice(1)}function Di(t,e){const i=Object.keys((t==null?void 0:t.states)??{});if(e){const r=i.find(n=>e.includes(n.split(".")[0]));if(r)return r}return i[0]}function J(t,e){return Object.keys((t==null?void 0:t.states)??{}).find(i=>e.includes(i.split(".")[0]))}function Kt(t,e,i){var r;return(r=Object.entries((t==null?void 0:t.states)??{}).find(([n,o])=>{const s=o==null?void 0:o.attributes;return n.startsWith(`${e}.`)&&typeof s=="object"&&s!==null&&s[i]!=null}))==null?void 0:r[0]}const Jn=class extends j{static getConfigForm(){return{schema:[$("name"),tt(),$("icon_color"),I(),Ae("tap_action"),Ae("hold_action")],computeLabel:B}}static getStubConfig(e){const i=Di(e),r={type:`custom:${this.cardType}`,name:"Action",icon:"mdi:console"};return i?{...r,tap_action:{action:"more-info"},entity:i}:{...r,tap_action:{action:"none"}}}validateConfig(e){if(!e.tap_action)throw new Error("tap_action is required")}getGridOptions(){return{columns:6,rows:1}}};Jn.cardType="";let vp=Jn;function P(t,e,i){if(!t.type)throw new Error("registerCard: the card type is empty");const r=e.cardType;if(r!==void 0&&r!==t.type)throw new Error(r===""?`registerCard: ${t.type} has an empty static cardType; set it in the card set's subclass`:`registerCard: ${t.type} has static cardType ${JSON.stringify(r)}`);customElements.get(t.type)||customElements.define(t.type,e);const n=window.customCards??(window.customCards=[]);n.some(o=>o.type===t.type)||n.push({type:t.type,name:t.name,description:t.description,preview:!0,documentationURL:`${i}/blob/main/docs/cards/${t.type}.md`})}const O="https://github.com/giampierobono/boberopia-cards",Cp="data:font/woff2;base64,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";let _n=!1;function D(){if(!_n){_n=!0;try{document.fonts.add(new FontFace("Fredoka",`url(${Cp})`,{weight:"300 700"}))}catch{}}}function eo(t,e,{cls:i="",style:r={},placeholder:n=!1}={}){if(!t)return n?m`<span></span>`:d;const o=H({"--bober-icon-size":`${e}px`,...r});return m`<ha-icon class=${i} .icon=${t} style=${o}></ha-icon>`}const Ap=new Set(["on","open","playing","cleaning","heat","cool","auto"]),Mp=new Set(["unavailable","unknown"]);function te(t,e={}){return t===void 0||Mp.has(t)?"offline":e.attention?"worried":e.active?"busy":Ap.has(t)?"happy":"asleep"}const Fp=new Set(["asleep","offline"]);function Tp(t,e,i={}){const r=i.size??96,n=i.idle&&!Fp.has(e)?" idle":"";return m`<svg
    class="creature mood-${e}${n}"
    viewBox="0 0 96 72"
    width=${r}
    height=${r*3/4}
    role=${i.label?"img":d}
    aria-label=${i.label||d}
    aria-hidden=${i.label?d:"true"}
  >
    ${t.body(e,i.pose)}
  </svg>`}function to(t,e,i=28){return m`<svg
    class="creature-head mood-${e}"
    viewBox="0 0 32 32"
    width=${i}
    height=${i}
    aria-hidden="true"
  >
    ${t.head(e)}
  </svg>`}const Ep=28;class Lp extends bt{render(e,i){return this.last&&(this.last.mood!==e||this.last.reaction!==i)&&(this.value=this.value==="a"?"b":"a"),this.last={mood:e,reaction:i},this.value??d}}const zp=ft(Lp);function Sp(t,e,i){var r;if(e.creature){const o=t.all().find(s=>s.id===e.creature);if(o)return o}if(e.icon){const o={cardType:e.cardType,icon:e.icon},s=t.creatureFor(o);return s.matches(o)>=1?s:void 0}const n=o=>typeof o=="string"?o:void 0;return t.creatureFor({cardType:e.cardType,domain:(r=e.entity)==null?void 0:r.split(".")[0],deviceClass:n(i==null?void 0:i.device_class),icon:n(i==null?void 0:i.icon),entityId:e.entity})}function Np(t){return(e,i)=>{var r;const n=i.size!==void 0&&i.size>0&&Number.isFinite(i.size)?i.size:Ep,o=i.entity?e==null?void 0:e.states[i.entity]:void 0,s=i.mood??(i.entity?te(o==null?void 0:o.state):"happy"),a=Sp(t,i,o==null?void 0:o.attributes),c=(r=i.entity)==null?void 0:r.split(".")[0],h=(a==null?void 0:a.id)==="blockle"&&c==="weather"||(a==null?void 0:a.id)==="rebootle"&&(c==="button"||c==="input_button"),f=i.reaction??(h?o==null?void 0:o.state:void 0),b=H({"--boberopia-head-size":`${n}px`}),w=a?to(a,s,n):m`<span class="head-badge mood-${s}"
          >${eo(i.icon,Math.round(n*4/7))}</span
        >`;return m`<span
      class="entity-head"
      data-creature=${(a==null?void 0:a.id)??d}
      title=${a?`${a.name} \xB7 ${a.tag}
${a.blurb}`:d}
      data-pop=${zp(s,f)}
      style=${b}
      >${w}</span
    >`}}const ie=Np({creatureFor:X,all:le}),io=t=>{const e=C(t);return M`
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
  `},re=M`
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
    ${io("a")}
    ${io("b")}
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
`,Op={green:"#00ff9c",cyan:"#00e5ff",amber:"#ffb000",red:"#ff3b5c",dim:"#4f7a66",bright:"#e6fff3",text:"#a8ffd2"},ji=new Map([["green",x("leafInk")],["cyan",x("skyDark")],["amber",x("heatInk")],["red",x("alert")],["dim",x("muted")],["bright",x("ink")],["text",x("ink")]]),Dp=new Map(Object.entries(Op).map(([t,e])=>[e,ji.get(t)])),jp=/^var\(\s*--bober-([a-z]+)\s*(?:,[^()]*)?\)$/;function Ip(t){const e=/^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(t);if(!e)return;const i=e[1];return i.length===3?`#${i[0]}${i[0]}${i[1]}${i[1]}${i[2]}${i[2]}`:`#${i}`}function Xt(t){var e;if(t===void 0)return;const i=t.trim().toLowerCase(),r=(e=jp.exec(i))==null?void 0:e[1];if(r!==void 0)return ji.get(r)??t;const n=Ip(i);return(n&&Dp.get(n))??t}const Bp=t=>ji.get(t),Ii=t=>C(x(t));function W(t){const e=t.creature;return typeof e=="string"&&e!==""?e:void 0}const Jt=(t,e)=>!!t&&(e===void 0||e==="unavailable");function ro(t,e){return t?Jt(t,e)?"offline":e==="unknown"?"happy":te(e):"happy"}function _t(t){const e=Xt((t==null?void 0:t.trim())||void 0);return e?{"--boberopia-accent":e,"--boberopia-head-ring":e}:{}}const je=M`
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
`,ei=M`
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
    box-shadow: 0 4px 0 ${Ii("outline")};
  }
  /* Unavailable: dusty beige and muted, like a switchboard brick. */
  ha-card.brick-btn.dead {
    background: ${Ii("beige")};
    color: ${Ii("muted")};
  }
`,S=t=>C(x(t)),q=M`
  :host {
    display: block;
    box-sizing: border-box;
    /* The creature peeks over the card's top edge, inside the host box; the bottom
       padding keeps the 7px brick shadow inside it too. */
    padding-top: 34px;
    padding-bottom: 7px;
    font-family: 'Fredoka', 'Nunito', 'Segoe UI Rounded', system-ui, sans-serif;
    color: ${S("ink")};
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
    background: ${S("card")};
    border: 3px solid ${S("outline")};
    border-radius: 12px;
    box-shadow: 0 7px 0 ${S("outline")};
    color: ${S("ink")};
    font-size: 14px;
    line-height: 1.35;
    text-align: start;
    /* A creature may overlap the top edge. */
    overflow: visible;
  }

  :focus-visible {
    outline: 3px solid ${S("outline")};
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
    color: ${S("muted")};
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
    border: 2px solid ${S("outline")};
    border-radius: 999px;
  }
  .creature-blurb {
    flex-basis: 100%;
    min-width: 0;
    font-size: 13px;
    line-height: 1.35;
    color: ${S("muted")};
    overflow-wrap: anywhere;
  }
  .subtitle {
    margin-top: 2px;
    font-size: 13px;
    font-weight: 500;
    color: ${S("muted")};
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
    color: ${S("ink")};
    background: ${S("cream")};
    border: 3px solid ${S("outline")};
    border-radius: 10px;
    box-shadow: 0 4px 0 ${S("outline")};
    cursor: pointer;
    touch-action: manipulation;
    -webkit-tap-highlight-color: transparent;
  }
  .brick-btn.go {
    background: ${S("mint")};
  }
  .brick-btn.close {
    background: ${S("peach")};
  }
  .brick-btn.lit {
    background: ${S("butter")};
  }
  .brick-btn.off {
    background: ${S("beige")};
  }
  .brick-btn.neutral {
    background: ${S("cream")};
  }
  .brick-btn:active:not([disabled]) {
    transform: translateY(4px);
    box-shadow: 0 0 0 ${S("outline")};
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
`,yt=M`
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
    color: ${S("muted")};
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
    border: 3px solid ${S("outline")};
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
    background: ${S("cream")};
    border: 3px solid ${S("outline")};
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
    background: ${S("cream")};
    border-left: 3px solid ${S("outline")};
    border-bottom: 3px solid ${S("outline")};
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
`,Bi=class fa extends vp{connectedCallback(){super.connectedCallback(),D()}cardClass(){var e;return`brick-btn ${Jt(this.config.entity,(e=this.stateObj())==null?void 0:e.state)?"dead":""}`}cardStyle(){return _t(this.config.icon_color)}renderBody(){var e;const i=this.config;return m`${ie(this.hass,{entity:i.entity,icon:i.icon||void 0,cardType:fa.cardType,creature:W(i),mood:ro(i.entity,(e=this.stateObj())==null?void 0:e.state)})} <span class="name small-name" title=${i.name}>${i.name}</span>`}};Bi.cardType="boberopia-action",Bi.styles=[q,ge,re,je,ei,M`
      ha-card.brick-btn {
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 8px;
        align-items: center;
      }
    `];let no=Bi;P({type:no.cardType,name:"Boberopia Action",description:"A small command brick with a creature head; a tap runs its action"},no,O);const oo=class extends j{static getConfigForm(){return{schema:[$("name"),tt(),$("icon_color"),I(),gt("size",["large","small"]),Ae("tap_action")],computeLabel:B}}static getStubConfig(e){const i=J(e,["light","switch","input_boolean"]);return{type:`custom:${this.cardType}`,name:"Button",...i?{entity:i}:{}}}get small(){return this.config.size==="small"}get lit(){var e;return((e=this.stateObj())==null?void 0:e.state)==="on"}defaultActions(){return this.config.entity?{tap_action:{action:"toggle"}}:{}}getGridOptions(){return this.small?{columns:3,rows:2}:{columns:6,rows:1}}};oo.cardType="";let Pp=oo;const qp=32;function Hp(t,e){return Jt(t,e)?"dead":t?e==="on"?"lit":"off":"neutral"}const Pi=class ba extends Pp{connectedCallback(){super.connectedCallback(),D()}cardClass(){var e;return`brick-btn ${Hp(this.config.entity,(e=this.stateObj())==null?void 0:e.state)} ${this.small?"small":""}`}cardStyle(){return _t(this.config.icon_color)}renderBody(){var e;const i=this.config;return m`${ie(this.hass,{entity:i.entity,icon:i.icon||void 0,cardType:ba.cardType,creature:W(i),mood:ro(i.entity,(e=this.stateObj())==null?void 0:e.state),size:this.small?qp:void 0})} <span class="name small-name" title=${i.name}>${i.name}</span>`}};Pi.cardType="boberopia-button",Pi.styles=[q,ge,re,je,ei,M`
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
    `];let so=Pi;P({type:so.cardType,name:"Boberopia Button",description:"A touch brick with a creature head that lights up while its entity is on"},so,O);function Ie(t,e,i,r){if(!t)return;const n=o=>{console.warn(`bober: ${e}.${i} failed`,o)};try{Promise.resolve(t.callService(e,i,r)).catch(n)}catch(o){n(o)}}const Up=["unavailable","unknown","off"];function ao(t){return t!==void 0&&!Up.includes(t)}function Qp(t,e){const i=t?t.state:"unavailable",r=t==null?void 0:t.attributes.friendly_name;return{live:ao(i),state:i,name:typeof r=="string"&&r?r:e}}const lo=class extends j{static getConfigForm(){return{schema:[I(),$("label"),$("aspect")],computeLabel:B,computeHelper:e=>e.name==="entity"?"The PTZ buttons are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["camera"]);return{type:`custom:${this.cardType}`,entity:i??"camera.example",label:"CAM"}}validateConfig(e){if(!e.entity||typeof e.entity!="string")throw new Error("entity is required (a camera entity)");const i=e.ptz;if(i!=null&&(typeof i!="object"||Array.isArray(i)))throw new Error("ptz must be a map of left, right, up and down button entities")}ptz(){return this.config.ptz??{}}watchedEntities(){const e=this.ptz();return[this.config.entity,e.left,e.right,e.up,e.down].filter(i=>typeof i=="string"&&i!=="")}tickMs(){return 1e3}getCardSize(){return this.config.ptz?6:5}getGridOptions(){return{columns:12,rows:"auto"}}model(){return Qp(this.stateObj(),this.config.entity)}ptzButton(e){var i;const r=this.ptz()[e];if(!r)return null;const n=(i=this.hass)==null?void 0:i.states[r];return{id:r,disabled:!n||n.state==="unavailable"}}pressPtz(e){const i=e.startsWith("input_button.")?"input_button":"button";Ie(this.hass,i,"press",{entity_id:e})}innerCardMod(){}shouldUpdate(e){return e.has("hass")&&this.inner&&(this.inner.hass=this.hass),super.shouldUpdate(e)}willUpdate(e){super.willUpdate(e),this.ensureInner()}aspect(){return this.config.aspect||"16x9"}ensureInner(){var e;if(!ao((e=this.stateObj())==null?void 0:e.state)){this.inner=void 0,this.innerKey=void 0,this.failedKey=void 0;return}const i=`${this.config.entity}|${this.aspect()}`;if(i===this.innerKey||i===this.failedKey)return;const r=window.loadCardHelpers;if(typeof r!="function")return;this.innerKey=i,this.failedKey=void 0;const n=this.innerCardMod(),o={type:"picture-entity",entity:this.config.entity,camera_view:"live",show_name:!1,show_state:!1,aspect_ratio:this.aspect(),tap_action:{action:"more-info"},...n===void 0?{}:{card_mod:{style:n}}};r().then(s=>{if(this.innerKey!==i)return;const a=s.createCardElement(o);a.hass=this.hass,this.inner=a,this.requestUpdate()}).catch(s=>{this.innerKey===i&&(this.innerKey=void 0,this.failedKey=i),console.warn("bober: camera stream card could not be created",s)})}};lo.cardType="";let Gp=lo;function Be(t){return t===void 0||t==="unavailable"||t==="unknown"}function Zp(t){return Be(t)?"r":t==="on"?"g":t==="off"?"d":"c"}function it(t){return t==null?[]:(Array.isArray(t)?t:[t]).map(e=>e===!0?"on":e===!1?"off":String(e))}function Yp(t){if(t!=null)return String(t)}function co(t,e){if(t==null)return null;const i=(e-Date.parse(t))/6e4;if(Number.isNaN(i))return null;const r=i<1;return i<60?{value:Math.round(i),unit:"m",justNow:r}:i<1440?{value:Math.round(i/60),unit:"h",justNow:r}:{value:Math.round(i/1440),unit:"d",justNow:r}}const po=new Map;function ti(t,e){const i=`${String(t)}|${JSON.stringify(e)}`;let r=po.get(i);if(!r){try{r=new Intl.DateTimeFormat(t,e)}catch{r=new Intl.DateTimeFormat("en",e)}po.set(i,r)}return r}const Vp=t=>t.replace(/[\u202f\u00a0]/g," "),Wp={day:"D",month:"M",year:"Y"};function uo(t,e){var i,r,n;const o=(i=t==null?void 0:t.locale)==null?void 0:i.date_format,s=o==="system"?void 0:((r=t==null?void 0:t.locale)==null?void 0:r.language)||"en",a=ti(s,{year:"numeric",month:"numeric",day:"numeric"}).formatToParts(e),c=b=>{var w;return((w=a.find(g=>g.type===b))==null?void 0:w.value)??""},h=((n=a.find(b=>b.type==="literal"))==null?void 0:n.value)??"/",f=o==="DMY"||o==="MDY"||o==="YMD"?o:a.filter(b=>b.type==="day"||b.type==="month"||b.type==="year").map(b=>Wp[b.type]).join("");return{text:f==="DMY"||f==="MDY"||f==="YMD"?[0,1,2].map(b=>c(f[b]==="D"?"day":f[b]==="M"?"month":"year")).join(h):a.map(b=>b.value).join(""),monthFirst:f.startsWith("M")}}function qi(t,e,i=!1){var r,n;const o=(r=t==null?void 0:t.locale)==null?void 0:r.time_format,s=o==="system"?void 0:((n=t==null?void 0:t.locale)==null?void 0:n.language)||"en",a=o==="12"?{hour12:!0}:o==="24"?{hourCycle:"h23"}:{},c=f=>({hour:f,minute:"2-digit",...i?{second:"2-digit"}:{},...a}),h=ti(s,c("numeric")).resolvedOptions().hourCycle;return Vp(ti(s,c(h==="h23"||h==="h24"?"2-digit":"numeric")).format(e))}function Rp(t,e){var i;const r=ti(((i=t==null?void 0:t.locale)==null?void 0:i.language)||"en",{day:"numeric",month:"short"}).formatToParts(e),n=o=>{var s;return((s=r.find(a=>a.type===o))==null?void 0:s.value)??""};return`${n("day")} ${n("month").replace(/\.$/,"")}`}function ho(t,e,i=!1){const{text:r,monthFirst:n}=uo(t,e);return`${r}${n?", ":" "}${qi(t,e,i)}`}function Kp(t,e){const i=/^(\d{4})-(\d{2})-(\d{2})$/.exec(e);if(i){const[o,s,a]=[Number(i[1]),Number(i[2]),Number(i[3])],c=new Date(o,s-1,a);return c.getFullYear()===o&&c.getMonth()===s-1&&c.getDate()===a?uo(t,c).text:null}const r=/^\d{10}$/.test(e)?Number(e)*1e3:/^\d{13}$/.test(e)?Number(e):/^\d+(\.\d*)?$/.test(e)?NaN:Date.parse(e),n=new Date(r);return Number.isNaN(n.getTime())?null:ho(t,n)}function Xp(t,e){return e?/^[%°]/.test(e)?`${t}${e}`:`${t} ${e}`:t}function ii(t){const e=typeof t=="number"?t:typeof t=="string"&&t.trim()!==""?Number(t):NaN;return Number.isFinite(e)?Math.min(20,Math.max(0,Math.trunc(e))):null}const Jp={comma_decimal:["en-US","en"],decimal_comma:["de","es","it"],space_comma:["fr","sv","cs"],quote_decimal:["de-CH"]};function _p(t){var e,i;const r=((e=t==null?void 0:t.locale)==null?void 0:e.language)||"en",n=(i=t==null?void 0:t.locale)==null?void 0:i.number_format;if(!n||n==="language")return{locales:r,useGrouping:!0};if(n==="system")return{locales:void 0,useGrouping:!0};if(n==="none")return{locales:"en-US",useGrouping:!1};const o=Jp[n];if(o)return{locales:o,useGrouping:!0};try{return{locales:Intl.getCanonicalLocales(n),useGrouping:!0}}catch{return{locales:r,useGrouping:!0}}}function eu(t){const e=String(Math.abs(t));if(e.includes("e"))return 20;const i=e.indexOf(".");return i<0?0:Math.min(20,e.length-i-1)}const mo=new Map;function N(t,e,i,r={}){const n=ii(i)??eu(e),o=_p(t),{locales:s}=o,a=o.useGrouping&&r.grouping!==!1,c=[String(s),a,n].join("|");let h=mo.get(c);if(!h){try{h=new Intl.NumberFormat(s,{minimumFractionDigits:n,maximumFractionDigits:n,useGrouping:a})}catch{return e.toFixed(n)}mo.set(c,h)}return h.format(e)}function tu(t,e){var i,r;const n=e.attributes.display_precision;if(ii(n)!==null)return n;const o=(r=(i=t==null?void 0:t.entities)==null?void 0:i[e.entity_id])==null?void 0:r.display_precision;return ii(o)!==null?o:void 0}function iu(t){return t.trim()!==""&&Number.isFinite(Number(t))}function fo(t,e,i){const r=e.state;if(!iu(r))return r;const n=ii(i)??tu(t,e);return n===void 0?ri(t,e):N(t,Number(r),n)}function bo(t,e,i={}){const r=/^(-?)(0|[1-9]\d*)(?:\.(\d+))?$/.exec(e);if(!r||r[2].length>15)return e;const n=r[3],o=`${r[1]}${r[2]}${n!=null&&n.replace(/0+$/,"")?`.${n.replace(/0+$/,"")}`:""}`;return String(Number(e))!==o?e:N(t,Number(e),(n==null?void 0:n.length)??0,i)}const ru=["number","input_number","counter"];function go(t){const e=t.entity_id.split(".")[0];if(ru.includes(e))return!0;const i=t.attributes;return e==="sensor"&&(!!i.unit_of_measurement||!!i.state_class)}function ri(t,e,i=!1){return e?i||go(e)?bo(t,e.state):e.state:""}const yo=["B/s","KB/s","MB/s","GB/s"];function nu(t,e){if(e===null||!Number.isFinite(e))return null;let i=e,r=0;for(;Number(i.toFixed(r?1:0))>=1024&&r<yo.length-1;)i/=1024,r++;return`${N(t,i,r?1:0)} ${yo[r]}`}const{I:ou}=Ja,wo=t=>t,su=t=>t.strings===void 0,$o=()=>document.createComment(""),wt=(t,e,i)=>{var r;const n=t._$AA.parentNode,o=e===void 0?t._$AB:e._$AA;if(i===void 0){const s=n.insertBefore($o(),o),a=n.insertBefore($o(),o);i=new ou(s,a,t,t.options)}else{const s=i._$AB.nextSibling,a=i._$AM,c=a!==t;if(c){let h;(r=i._$AQ)==null||r.call(i,t),i._$AM=t,i._$AP!==void 0&&(h=t._$AU)!==a._$AU&&i._$AP(h)}if(s!==o||c){let h=i._$AA;for(;h!==s;){const f=wo(h).nextSibling;wo(n).insertBefore(h,o),h=f}}}return i},Ve=(t,e,i=t)=>(t._$AI(e,i),t),au={},lu=(t,e=au)=>t._$AH=e,cu=t=>t._$AH,Hi=t=>{t._$AR(),t._$AA.remove()};const $t=(t,e)=>{var i;const r=t._$AN;if(r===void 0)return!1;for(const n of r)(i=n._$AO)==null||i.call(n,e,!1),$t(n,e);return!0},ni=t=>{let e,i;do{if((e=t._$AM)===void 0)break;i=e._$AN,i.delete(t),t=e}while((i==null?void 0:i.size)===0)},xo=t=>{for(let e;e=t._$AM;t=e){let i=e._$AN;if(i===void 0)e._$AN=i=new Set;else if(i.has(t))break;i.add(t),uu(e)}};function du(t){this._$AN!==void 0?(ni(this),this._$AM=t,xo(this)):this._$AM=t}function pu(t,e=!1,i=0){const r=this._$AH,n=this._$AN;if(n!==void 0&&n.size!==0)if(e)if(Array.isArray(r))for(let o=i;o<r.length;o++)$t(r[o],!1),ni(r[o]);else r!=null&&($t(r,!1),ni(r));else $t(this,t)}const uu=t=>{t.type==Vt.CHILD&&(t._$AP??(t._$AP=pu),t._$AQ??(t._$AQ=du))};class hu extends bt{constructor(){super(...arguments),this._$AN=void 0}_$AT(e,i,r){super._$AT(e,i,r),xo(this),this.isConnected=e._$AU}_$AO(e,i=!0){var r,n;e!==this.isConnected&&(this.isConnected=e,e?(r=this.reconnected)==null||r.call(this):(n=this.disconnected)==null||n.call(this)),i&&($t(this,e),ni(this))}setValue(e){if(su(this._$Ct))this._$Ct._$AI(e,this);else{const i=[...this._$Ct._$AH];i[this._$Ci]=e,this._$Ct._$AI(i,this,0)}}disconnected(){}reconnected(){}}const mu="button, a[href], input, select, textarea";function fu(t){t.matches(mu)||(t.hasAttribute("tabindex")||t.setAttribute("tabindex","0"),t.hasAttribute("role")||t.setAttribute("role","button"))}class bu extends hu{constructor(e){if(super(e),this.handlers={},this.element=null,this.tracker=new Kn({onAction:i=>{var r;(r=i==="tap"?this.handlers.tap:this.handlers.hold)==null||r()},hasHold:()=>this.handlers.hold!==void 0}),e.type!==Vt.ELEMENT)throw new Error("press() must be used in element position: <button ${press({...})}>")}render(e){return ve}update(e,[i]){return this.handlers=i,e.element!==this.element&&(this.element=e.element,this.element.setAttribute(Wn,""),fu(this.element)),this.element.classList.toggle("hold",i.hold!==void 0),this.isConnected&&this.tracker.attach(this.element),ve}disconnected(){this.tracker.attach(null)}reconnected(){this.tracker.attach(this.element)}}const G=ft(bu),Ui={name:"happy",seconds:13,stops:[[0,100],[6,100],[23.5,50],[33.5,50],[51,0],[59,0],[94,100],[100,100]],turns:[[25,-1],[30,1],[54,-1],[96,1]],turn:.35,step:.32},Qi={name:"busy",seconds:5,stops:[[0,100],[4,100],[46,0],[54,0],[96,100],[100,100]],turns:[[48,-1],[96.4,1]],turn:.2,step:.18},gu=2,yu=t=>`${Number(t.toFixed(2))}%`,Gi=(t,e)=>`@keyframes ${t} {
${e.map(([i,r])=>`  ${yu(i)} { transform: ${r}; }`).join(`
`)}
}`;function wu(t){return Gi(`boberopia-walk-${t.name}`,t.stops.map(([e,i])=>[e,`translateX(${i}%)`]))}function $u(t){const e=t.turn/t.seconds*100,i=[[0,"scaleX(1)"]];let r=1;for(const[n,o]of t.turns)i.push([n,`scaleX(${r})`],[n+e,`scaleX(${o})`]),r=o;return i.push([100,`scaleX(${r})`]),Gi(`boberopia-face-${t.name}`,i)}function ko(t,e){const i=t.step/t.seconds*100,r="translateY(0)",n=`translateY(-${gu}px)`,o=[[0,r]];for(let s=1;s<t.stops.length;s++){const[a,c]=t.stops[s-1],[h,f]=t.stops[s];if(c===f)continue;const b=Math.floor((h-a)/i);o.push([a,r]);for(let w=1;w<b;w++){const g=e==="a"?w%2===1:w%2===0;o.push([a+w*i,g?n:r])}o.push([h,r])}return o.push([100,r]),Gi(`boberopia-feet-${e}-${t.name}`,o)}function vo(t){return[wu(t),$u(t),ko(t,"a"),ko(t,"b")].join(`
`)}const xu=M`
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
`,ye=M`7.2s`;function Co(t){const e=C(t);return M`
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
  `}const ku=M`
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

  ${Co("a")}
  ${Co("b")}
`;function vu(t){const e=il[t.tag];return m`<div class="identity">
      <span class="dex">#${String(t.dexNo).padStart(3,"0")}</span>
      <span class="name">${t.name}</span>
      <span class="type-chip" style=${H({background:e.bg,color:e.text})}
        >${t.tag}</span
      >
      ${t.blurb?m`<span class="creature-blurb">${t.blurb}</span>`:d}
    </div>
    ${t.subtitle?m`<div class="subtitle">${t.subtitle}</div>`:d}`}function oi(t){const e=t.pct===null||Number.isNaN(t.pct)?null:Math.min(100,Math.max(0,t.pct));return m`<div class="energy-row">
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
        style=${H({width:`${e??0}%`,background:an[t.level]})}
      ></div>
    </div>
    ${t.valueText?m`<span class="energy-value">${t.valueText}</span>`:d}
  </div>`}function Cu(t){const e=m`<div class="bubble" ?hidden=${!t}>${t??""}</div>`;return m`<div class="bubble-status" role="status">${e}</div>`}const Au=t=>C(x(t)),Ao=54,xt=96,Mu=xt*3/4,Fu={happy:Ui,busy:Qi};function Mo(t){const e=i=>C(`boberopia-${i}-${t.name} ${t.seconds}s ease-in-out infinite`);return M`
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
  `}const Fo=t=>t==="happy"||t==="busy";class Tu extends bt{constructor(){super(...arguments),this.variant="b",this.visible=!1}render(e,i,r,n){const o=this.previous;this.previous={id:e,mood:i,active:r,cue:n};const s=n!==void 0&&(o==null?void 0:o.cue)!==n;return(o==null?void 0:o.id)!==e||!Fo(i)&&!(i==="worried"&&n!==void 0)?this.visible=!1:(s||r!=null&&r.some(a=>{var c;return!((c=o.active)!=null&&c.includes(a))})||Fo(i)&&r===void 0&&o.mood!==i)&&(this.variant=this.variant==="a"?"b":"a",this.visible=!0),this.visible?this.variant:d}}const Eu=ft(Tu),To=t=>{const e=C(`boberopia-react-${t}`);return M`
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
    padding-top: ${Ao}px;
  }
  /*
   * The peek is a track across the card's top. The walker box is the track minus the
   * creature, so translateX(100%) of its own width is the whole travel: 100% parks the
   * resident at the right end (where it rests when it does not walk, and under reduced
   * motion), 0% is the left end.
   */
  .peek {
    position: absolute;
    top: -${Ao}px;
    left: 16px;
    right: 16px;
    height: ${Mu}px;
    z-index: 2;
    pointer-events: none;
    /* The walker box spills right while parked (translateX(100%)); clip it sideways only,
       so the z's, the bob and the bubble still rise above the card. */
    overflow-x: clip;
  }
  .peek-walker {
    width: calc(100% - ${xt}px);
    height: 100%;
    transform: translateX(100%);
  }
  .peek-facing {
    width: ${xt}px;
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
    right: ${xt+16+2}px;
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
    box-shadow: 0 3px 0 ${Au("outline")};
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
    ${Mo(Ui)}
    ${Mo(Qi)}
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
    ${To("a")}
    ${To("b")}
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
    ${xu}
    ${ku}
    ${C(vo(Ui))}
    ${C(vo(Qi))}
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
`;function he(t,e,i){const r=i.walk?Fu[e]:void 0,n=Tp(t,e,{size:xt,pose:i.pose,idle:!0,label:i.label??t.name});return m`<div
      class="peek${r?` walking walk-${r.name}`:""}"
      data-creature=${t.id}
      data-reaction=${Eu(t.id,e,i.active,i.cue)}
    >
      <div class="peek-walker">
        <div class="peek-facing">${n}</div>
      </div>
    </div>
    <div class="peek-bubble">${Cu(i.bubble)}</div>
    ${vu({...t,subtitle:i.subtitle})}`}const me=t=>t.charAt(0).toUpperCase()+t.slice(1),Pe=t=>me(t.replace(/_/g," ").trim()),Zi=(t,e)=>`${t} ${e}${t===1?"":"s"}`,we=t=>C(x(t)),Lu="Cam",zu="I can't see anything",Yi=12,Su=52,Nu=[{key:"left",icon:"\u25C0",title:"Pan left"},{key:"up",icon:"\u25B2",title:"Tilt up"},{key:"down",icon:"\u25BC",title:"Tilt down"},{key:"right",icon:"\u25B6",title:"Pan right"}];function Ou(t){const e=t.live?"happy":t.state==="off"?"asleep":"offline";return{mood:e,status:t.live?"Live":e==="asleep"?"Off":"Offline",stateText:me(t.state),bubble:t.state==="unavailable"?`${t.name}: ${zu}`:null}}const Vi=class ga extends Gp{connectedCallback(){super.connectedCallback(),D()}cardClass(){return"camera"}renderHud(e,i){const r=this.config.label||Lu;return m`<div class="hud ${e.live?"live":"down"}">
      <div class="pills">
        <span class="pill status"
          ><span class="dot" aria-hidden="true"></span
          ><span class="status-text" title=${`${i.status} \xB7 ${r}`}
            >${i.status}<span class="label"> · ${r}</span></span
          ></span
        >
        <span class="pill clock">${qi(this.hass,new Date,!0)}</span>
      </div>
      ${e.live?d:m`<div class="nosig ${i.mood}">
              <span class="nosig-title"
                >${i.mood==="asleep"?"Hootle is napping":"No picture"}</span
              >
              <span class="nosig-state">${i.stateText}</span>
            </div>`}
    </div>`}renderPtz(){return this.config.ptz?m`<div class="ptz">
      ${Nu.map(({key:e,icon:i,title:r})=>{const n=this.ptzButton(e);return n?m`<button
          class="brick-btn neutral"
          title=${r}
          aria-label=${r}
          ?disabled=${n.disabled}
          ${G({tap:()=>this.pressPtz(n.id)})}
        >
          <span class="glyph" aria-hidden="true">${i}</span>
        </button>`:m`<span></span>`})}
    </div>`:d}renderBody(){const e=this.model(),i=Ou(e),r=X({cardType:ga.cardType,domain:"camera",entityId:this.config.entity});return m`${he(r,i.mood,{walk:!1,bubble:i.bubble})}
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
      ${this.renderPtz()}`}};Vi.cardType="boberopia-camera",Vi.styles=[q,ge,de,pe,ue,M`
      ha-card.camera {
        padding: ${Yi}px;
      }
      .camera .identity {
        margin-block-end: 16px;
      }
      /* Hootle stays parked on the right, feet on the frame's top edge. */
      .camera .peek {
        top: -${Su}px;
        left: ${Yi}px;
        right: ${Yi+6}px;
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
    `];let Eo=Vi;P({type:Eo.cardType,name:"Boberopia Camera",description:"A live camera in a brick frame, with Hootle perched on top keeping watch"},Eo,O);const Du=["g","c","a","r","d","w","alarm","blink","ell","t-xs","t-s","t-m","t-l","t-xl","t-row","t-line","t-gap","t-track"],ju=32,Lo="Text or a template. Markup: span, b, i, div, br, small with the classes g c a r d w alarm blink ell t-xs t-s t-m t-l t-xl t-row t-line t-gap t-track.",Iu=new Set(Du),zo="http://www.w3.org/1999/xhtml",Bu=new Map([["span",(t,e)=>m`<span class=${t}>${e}</span>`],["b",(t,e)=>m`<b class=${t}>${e}</b>`],["i",(t,e)=>m`<i class=${t}>${e}</i>`],["div",(t,e)=>m`<div class=${t}>${e}</div>`],["small",(t,e)=>m`<small class=${t}>${e}</small>`],["br",t=>m`<br class=${t} />`]]),Pu=new Set(["script","style","template","noscript"]);function qu(t){const e=(t.getAttribute("class")??"").split(/[\t\n\f\r ]+/).filter(i=>Iu.has(i));return e.length?[...new Set(e)].join(" "):d}function Hu(t){let e="";const i=[t];for(let r=i.pop();r;r=i.pop())if(r.nodeType===Node.TEXT_NODE)e+=r.nodeValue??"";else if(r.nodeType===Node.ELEMENT_NODE&&!Uu(r)){const n=r.childNodes;for(let o=n.length-1;o>=0;o--)i.push(n[o])}return e}function Uu(t){return t.localName==="script"||t.localName==="style"?!0:t.namespaceURI===zo&&Pu.has(t.localName)}function So(t,e){const i=[];return t.childNodes.forEach(r=>{const n=Qu(r,e);n!==""&&i.push(n)}),i}function Qu(t,e){if(t.nodeType===Node.TEXT_NODE)return t.nodeValue??"";if(t.nodeType!==Node.ELEMENT_NODE)return"";const i=t,r=i.namespaceURI===zo?Bu.get(i.localName):void 0;return!r||e>=ju?Hu(i):r(qu(i),So(i,e+1))}function Wi(t){const e=document.createElement("template");return e.innerHTML=t,m`${So(e.content,0)}`}const No=t=>t.includes("{{")||t.includes("{%");function Ri(t){return typeof t=="string"&&No(t)}function Gu(t){return t==null?"":typeof t=="string"?t:JSON.stringify(t)}class kt{constructor(e,i){this.connected=!1,this.rendered="",this.renderedFor=null,this.warned=new Set,this.active=null,this.stop=null,this.host=e,this.getSource=i,e.addController(this)}get value(){const e=this.getSource().template??"";return No(e)?this.renderedFor===e?this.rendered:"":e}hostConnected(){this.connected=!0,this.sync()}hostUpdate(){this.sync()}hostDisconnected(){this.connected=!1,this.sync()}sync(){var e,i,r;const{hass:n,template:o}=this.connected?this.getSource():{},s=n==null?void 0:n.connection,a=s&&Ri(o)?{template:o,connection:s}:null;(a==null?void 0:a.template)===((e=this.active)==null?void 0:e.template)&&(a==null?void 0:a.connection)===((i=this.active)==null?void 0:i.connection)||((r=this.stop)==null||r.call(this),this.stop=null,this.active=a,a&&(a.template!==this.renderedFor&&(this.rendered="",this.renderedFor=a.template,this.warned=new Set),this.stop=this.subscribe(a.connection,a.template)))}warn(e,i){const r=i instanceof Error?i.message:JSON.stringify(i);this.warned.has(r)||(this.warned.add(r),console.warn("bober: template failed",e,i))}fail(e,i){this.warn(e,i),this.rendered="",this.host.requestUpdate()}subscribe(e,i){let r=!0,n=null;const o=a=>{try{Promise.resolve(a()).catch(()=>{})}catch{}},s=a=>{if(!r)return;const c=a;if(c.error!==void 0){c.level==="WARNING"?this.warn(i,c.error):this.fail(i,c.error);return}this.rendered=Gu(c.result),this.host.requestUpdate()};return e.subscribeMessage(s,{type:"render_template",template:i,report_errors:!0}).then(a=>{r?n=a:o(a)},a=>{r&&this.fail(i,a)}),()=>{r=!1,n&&o(n),n=null}}}const Oo="HH:mm",Do="ddd D MMMM",Zu=6e4,si=t=>{const e=new Intl.DateTimeFormat("en-GB",t);return i=>e.format(i)},Yu=si({weekday:"short"}),Vu=si({weekday:"long"}),Wu=si({month:"short"}),Ru=si({month:"long"}),vt=t=>String(t).padStart(2,"0"),jo=t=>t.getHours()%12||12,Ku={YYYY:t=>String(t.getFullYear()),MMMM:Ru,MMM:Wu,MM:t=>vt(t.getMonth()+1),M:t=>String(t.getMonth()+1),dddd:Vu,ddd:Yu,DD:t=>vt(t.getDate()),D:t=>String(t.getDate()),HH:t=>vt(t.getHours()),H:t=>String(t.getHours()),hh:t=>vt(jo(t)),h:t=>String(jo(t)),mm:t=>vt(t.getMinutes()),A:t=>t.getHours()<12?"AM":"PM"},Xu=/\[([^\]]*)\]|YYYY|MMMM|MMM|MM|M|dddd|ddd|DD|D|HH|H|hh|h|mm|A/g;function Io(t,e){return e.replace(Xu,(i,r)=>r??Ku[i](t))}const Ju=`Tokens: HH H (24 h), hh h (12 h), mm, A (AM/PM), [text] literal. Default ${Oo}.`,_u=`Tokens: dddd ddd (weekday), D DD (day), MMMM MMM MM M (month), YYYY, [text] literal. Default ${Do}.`,Bo=t=>typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):"",Ki=class extends j{constructor(){super(),this.body=new kt(this,()=>{var e;return{hass:this.hass,template:Bo((e=this.maybeConfig)==null?void 0:e.body)}}),this.onNightClick=e=>{e.stopPropagation(),this.hideNight()},this.onNightKey=e=>{e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),e.stopPropagation(),this.hideNight())},this.nightHidden=!1}static getConfigForm(){return{schema:[$("body",{multiline:!0}),{name:"night_entity",selector:{entity:{domain:["input_boolean","binary_sensor"]}}},$("time_format"),$("date_format")],computeLabel:B,computeHelper:e=>({body:Lo,time_format:Ju,date_format:_u})[e.name]}}static getStubConfig(){return{type:`custom:${this.cardType}`}}validateConfig(e){const i=this.constructor.cardType;for(const r of["time_format","date_format"]){const n=e[r];if(n!=null&&typeof n!="string")throw new Error(`${i}: ${r} must be text`)}}watchedEntities(){const e=this.config;return[e.entity,e.night_entity].filter(i=>!!i)}tickMs(){return 1e4}getCardSize(){return 5}getGridOptions(){return{columns:6,rows:"auto"}}disconnectedCallback(){super.disconnectedCallback(),this.resetNight()}willUpdate(e){super.willUpdate(e),this.isNight()||this.resetNight()}isNight(){var e,i;const r=this.config.night_entity;return!!r&&((i=(e=this.hass)==null?void 0:e.states[r])==null?void 0:i.state)==="on"}showNight(){return this.isNight()&&!this.nightHidden}resetNight(){this.hideTimer!==void 0&&clearTimeout(this.hideTimer),this.hideTimer=void 0,this.nightHidden=!1}hideNight(){this.resetNight(),this.nightHidden=!0,this.hideTimer=setTimeout(()=>{this.hideTimer=void 0,this.nightHidden=!1},Zu)}timeText(){return Io(new Date,this.config.time_format||Oo)}dateText(){return Io(new Date,this.config.date_format||Do)}hasBody(){return Bo(this.config.body)!==""}bodyText(){return this.body.value}};Ki.cardType="",Ki.properties={nightHidden:{state:!0}};let eh=Ki;const rt=t=>C(Bp(t)??"inherit"),th=Object.freeze({"t-xs":"0.8em","t-s":"0.9em","t-m":"1.15em","t-l":"1.5em","t-xl":"2.2em"}),Ct=t=>C(th[t]),qe=M`
  .g {
    color: ${rt("green")};
    font-weight: 600;
  }
  .c {
    color: ${rt("cyan")};
    font-weight: 600;
  }
  .a {
    color: ${rt("amber")};
    font-weight: 600;
  }
  .r {
    color: ${rt("red")};
    font-weight: 600;
  }
  .d {
    color: ${rt("dim")};
  }
  .w {
    color: ${rt("bright")};
    font-weight: 700;
  }
  .ell {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    min-width: 0;
  }

  .t-xs {
    font-size: ${Ct("t-xs")};
  }
  .t-s {
    font-size: ${Ct("t-s")};
  }
  .t-m {
    font-size: ${Ct("t-m")};
  }
  .t-l {
    font-size: ${Ct("t-l")};
  }
  .t-xl {
    font-size: ${Ct("t-xl")};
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
`,Xi=t=>C(x(t)),ih=56,Ji=class ya extends eh{connectedCallback(){super.connectedCallback(),D()}render(){const e=this.showNight()?m`<div
          class="night"
          role="button"
          tabindex="0"
          aria-label="Hide the night screen for a minute"
          data-bober-own-action
          @click=${this.onNightClick}
          @keydown=${this.onNightKey}
        >
          <div class="night-time">${this.timeText()}</div>
        </div>`:d;return m`${super.render()}${e}`}renderBody(){const e=this.config,i=ie(this.hass,{entity:e.entity,cardType:ya.cardType,creature:W(e),size:ih}),r=this.hasBody()?m`<div class="body">${Wi(this.bodyText())}</div>`:d;return m`<div class="wrap">
      <div>
        <div class="now">${i}<span class="time">${this.timeText()}</span></div>
        <div class="date">${this.dateText()}</div>
      </div>
      ${r}
    </div>`}};Ji.cardType="boberopia-clock",Ji.styles=[q,re,qe,M`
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
        color: ${Xi("ink")};
        font-variant-numeric: tabular-nums;
        overflow-wrap: anywhere;
      }
      .date {
        font-size: 22px;
        font-weight: 600;
        margin-top: 10px;
        color: ${Xi("skyDark")};
        overflow-wrap: anywhere;
      }
      .body {
        font-size: 22px;
        line-height: 1.5;
        padding-top: 12px;
        border-top: 2px dashed ${Xi("beige")};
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
    `];let Po=Ji;P({type:Po.cardType,name:"Boberopia Clock",description:"A wall clock with Tockle, the date, a templated body and a night screen"},Po,O);function rh(t,e,i){const r=e==null?void 0:e.attributes.friendly_name,n=e==null?void 0:e.attributes.unit_of_measurement;return{name:t.name??r??t.entity,state:(e==null?void 0:e.state)??"unavailable",valueText:e?fo(i,e):"unavailable",unit:n||null}}const qo=class extends j{static getConfigForm(){return{schema:[I(),$("name"),tt(),Ae("tap_action"),Ae("hold_action")],computeLabel:B}}static getStubConfig(e){const i=J(e,["light","switch","input_boolean","fan"]);return{type:`custom:${this.cardType}`,entity:i??"light.example"}}validateConfig(e){if(!e.entity)throw new Error("entity is required")}defaultActions(){return{tap_action:{action:"toggle"},hold_action:{action:"more-info"}}}getGridOptions(){return{columns:6,rows:1}}model(){return rh(this.config,this.stateObj(),this.hass)}};qo.cardType="";let nh=qo;const We=t=>C(x(t));function oh(t){switch(Zp(t)){case"g":return"lit";case"d":return"off";case"r":return"dead";default:return"value"}}function sh(t){const e=t.valueText===t.state?me(t.valueText.replace(/_/g," ")):t.valueText;return t.unit?`${e} ${t.unit}`:e}function ah(t){return Be(t)?"offline":t==="off"?"asleep":"happy"}const _i=class wa extends nh{connectedCallback(){super.connectedCallback(),D()}cardClass(){return`brick-btn ${Be(this.model().state)?"dead":""}`}renderBody(){const e=this.config,i=this.model(),r=sh(i);return m`${ie(this.hass,{entity:e.entity,icon:e.icon||void 0,cardType:wa.cardType,creature:W(e),mood:ah(i.state)})}
      <span class="name small-name" title=${i.name}>${i.name}</span>
      <span class="pill ${oh(i.state)}" title=${r}>${r}</span>`}};_i.cardType="boberopia-control",_i.styles=[q,ge,re,je,ei,M`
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
        border: 2px solid ${We("outline")};
        border-radius: 999px;
        background: ${We("cream")};
      }
      .pill.lit {
        background: ${We("butter")};
      }
      .pill.off {
        background: ${We("beige")};
        color: ${We("muted")};
      }
      .pill.value {
        color: ${We("skyDark")};
      }
      /* Coral text stays bold. */
      .pill.dead {
        color: ${We("alert")};
        font-weight: 700;
      }
    `];let Ho=_i;P({type:Ho.cardType,name:"Boberopia Control",description:"A compact control brick with a creature head, the name and its state"},Ho,O);const lh=["off","idle","standby"];function ch(t){const e=Math.round(t);return e>=60?`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`:String(e)}function dh(t,e,i,r){const n=t==="unavailable"||t==="unknown",o=t.trim().toLowerCase(),s=r.map(c=>String(c).toLowerCase()).includes(o),a=!n&&!s&&e!==null&&e>0;return{status:n?"offline":a?"running":s?"idle":"done",pct:a&&i?Math.max(0,Math.min(1,e/i)):0,remainingText:a?ch(e):null,hours:a&&Math.round(e)>=60,state:t.trim()}}function ph(t,e,i){const r=(e==null?void 0:e.state)??"unavailable",n=r==="unavailable"||r==="unknown";return{entity:t.entity,label:t.label??"",value:n||!e?null:ri(i,e).trim(),unit:t.unit??(e==null?void 0:e.attributes.unit_of_measurement)??""}}function Uo(t){const e=parseFloat((t==null?void 0:t.state)??"");return Number.isNaN(e)?null:e}const Qo=class extends j{static getConfigForm(){return{schema:[$("title"),$("source"),I("remaining_entity"),I("total_entity"),I("status_entity")],computeLabel:B,computeHelper:e=>e.name==="title"?"Idle states and rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["sensor"]);return{type:`custom:${this.cardType}`,remaining_entity:i??"sensor.example",status_entity:i??"sensor.example"}}validateConfig(e){if(e.rows!=null&&!Array.isArray(e.rows))throw new Error("rows must be a list");if(e.idle!=null&&!Array.isArray(e.idle))throw new Error("idle must be a list");if((e.rows??[]).some(i=>!(i!=null&&i.entity)))throw new Error("each row needs an entity")}watchedEntities(){const e=this.config;return[e.remaining_entity,e.total_entity,e.status_entity,...(e.rows??[]).map(i=>i.entity)].filter(i=>!!i)}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}model(){var e;const i=this.config;return dh(((e=this.stateObj(i.status_entity))==null?void 0:e.state)??"unknown",Uo(this.stateObj(i.remaining_entity)),Uo(this.stateObj(i.total_entity)),i.idle??lh)}rows(){return(this.config.rows??[]).map(e=>ph(e,this.stateObj(e.entity),this.hass))}openRow(e){De(this,e)}};Qo.cardType="";let uh=Qo;const Go=(t,e,i)=>{const r=new Map;for(let n=e;n<=i;n++)r.set(t[n],n);return r},Ee=ft(class extends bt{constructor(t){if(super(t),t.type!==Vt.CHILD)throw Error("repeat() can only be used in text expressions")}dt(t,e,i){let r;i===void 0?i=e:e!==void 0&&(r=e);const n=[],o=[];let s=0;for(const a of t)n[s]=r?r(a,s):s,o[s]=i(a,s),s++;return{values:o,keys:n}}render(t,e,i){return this.dt(t,e,i).values}update(t,[e,i,r]){const n=cu(t),{values:o,keys:s}=this.dt(e,i,r);if(!Array.isArray(n))return this.ut=s,o;const a=this.ut??(this.ut=[]),c=[];let h,f,b=0,w=n.length-1,g=0,k=o.length-1;for(;b<=w&&g<=k;)if(n[b]===null)b++;else if(n[w]===null)w--;else if(a[b]===s[g])c[g]=Ve(n[b],o[g]),b++,g++;else if(a[w]===s[k])c[k]=Ve(n[w],o[k]),w--,k--;else if(a[b]===s[k])c[k]=Ve(n[b],o[k]),wt(t,c[k+1],n[b]),b++,k--;else if(a[w]===s[g])c[g]=Ve(n[w],o[g]),wt(t,n[b],n[w]),w--,g++;else if(h===void 0&&(h=Go(s,g,k),f=Go(a,b,w)),h.has(a[b]))if(h.has(a[w])){const E=f.get(s[g]),Z=E!==void 0?n[E]:null;if(Z===null){const Y=wt(t,n[b]);Ve(Y,o[g]),c[g]=Y}else c[g]=Ve(Z,o[g]),wt(t,n[b],Z),n[E]=null;g++}else Hi(n[w]),w--;else Hi(n[b]),b++;for(;g<=k;){const E=wt(t,c[k+1]);Ve(E,o[g]),c[g++]=E}for(;b<=w;){const E=n[b++];E!==null&&Hi(E)}return this.ut=s,lu(t,c),ve}}),Zo=t=>C(x(t)),oe=M`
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
    border-bottom: 2px dashed ${Zo("beige")};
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
    color: ${Zo("muted")};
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
`;function nt(t,e){const i=e==null?void 0:e.trim();return m`<div class="title">
    <span class="title-text">${t}</span>
    ${i?m`<span class="source">${i}</span>`:d}
  </div>`}const $e=t=>C(x(t)),hh=.1,Yo=t=>t.status==="running"&&t.pct>0&&t.pct<=hh;function mh(t){const e=Pe(t.state);switch(t.status){case"offline":return{mood:"offline",level:"off",big:"Off",sub:"No signal",statusText:"Offline",statusTone:"alert"};case"running":return{mood:Yo(t)?"worried":"busy",level:Yo(t)?"alert":"fine",big:t.remainingText??"",sub:t.hours?"h:mm left":"min left",statusText:e,statusTone:"warm"};case"idle":return{mood:"asleep",level:"off",big:"Idle",sub:e,statusText:e,statusTone:"fine"};case"done":return{mood:"happy",level:"fine",big:"Done",sub:e,statusText:e,statusTone:"fine"}}}const fh=t=>t.value===null?"--":Pe(t.value),er=class $a extends uh{connectedCallback(){super.connectedCallback(),D()}renderRow(e){const i=fh(e),r=e.value!==null&&e.unit?e.unit:"";return m`<div class="kv-row" ${G({tap:()=>this.openRow(e.entity)})}>
      <span class="lbl" title=${e.label||d}>${e.label}</span>
      <span
        class="val ${e.value===null?"missing":""}"
        title=${r?`${i} ${r}`:i}
        >${i}${r?m` <span class="unit">${r}</span>`:d}</span
      >
    </div>`}renderBody(){const e=this.config,i=this.model(),r=mh(i),n=ie(this.hass,{entity:e.status_entity,cardType:$a.cardType,creature:W(e),mood:r.mood,size:44});return m`<div class="titled">
      ${nt(e.title??"Timer",e.source)}
      <div class="hero">
        ${n}
        <div class="left">
          <span class="big">${r.big}</span>
          <span class="sub" title=${r.sub}>${r.sub}</span>
        </div>
      </div>
      <div class="bar">${oi({pct:i.pct*100,level:r.level})}</div>
      <div class="status-row">
        <span class="label">Status</span>
        <span class="status ${r.statusTone}" title=${r.statusText}>${r.statusText}</span>
      </div>
      ${Ee(this.rows(),(o,s)=>`${s}:${o.entity}`,o=>this.renderRow(o))}
    </div>`}};er.cardType="boberopia-countdown",er.styles=[q,yt,re,oe,M`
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
    `];let Vo=er;P({type:Vo.cardType,name:"Boberopia Countdown",description:"A timer whose energy bar drains, with Tockle fretting near the end"},Vo,O);function bh(t,e,i){const r=(t==null?void 0:t.state)??"unavailable",n=r==="unavailable"||r==="unknown",o=t==null?void 0:t.attributes.current_position;let s=null;o!=null&&o!==""&&!Number.isNaN(Number(o))?s=Number(o):r==="open"?s=100:r==="closed"&&(s=0);const a=n?"offline":r==="opening"||r==="closing"?"moving":s!==null&&s>0?"open":"closed",c=n||e;return{pos:s,posText:s===null?null:N(i,Math.round(s),0),state:r,status:a,disabled:{open:c||s!==null&&s>=100,stop:c,close:c||s!==null&&s<=0}}}const Wo=class extends j{constructor(){super(...arguments),this.source=new kt(this,()=>{var e;return{hass:this.hass,template:(e=this.maybeConfig)==null?void 0:e.source}})}static getConfigForm(){return{schema:[$("title"),$("source")],computeLabel:B,computeHelper:e=>e.name==="title"?"Rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["cover"])??"cover.example";return{type:`custom:${this.cardType}`,rows:[{label:"COVER",entity:i}]}}validateConfig(e){if(!Array.isArray(e.rows))throw new Error("rows must be a list");if(e.rows.some(i=>!(i!=null&&i.entity)))throw new Error("each row needs an entity")}watchedEntities(){const e=[];for(const i of this.config.rows)e.push(i.entity),i.auto_entity&&e.push(i.auto_entity),i.lock_entity&&e.push(i.lock_entity);return e}getCardSize(){return 1+this.config.rows.length*2}getGridOptions(){return{columns:12,rows:"auto"}}toggle(e){Ie(this.hass,e.split(".")[0]==="switch"?"switch":"homeassistant","toggle",{entity_id:e})}rowModel(e){const i=n=>{var o;return((o=this.stateObj(n))==null?void 0:o.state)==="on"},r=i(e.lock_entity);return{...bh(this.stateObj(e.entity),r,this.hass),locked:r,autoOn:i(e.auto_entity)}}coverCommand(e,i){Ie(this.hass,"cover",`${i}_cover`,{entity_id:e})}rowName(e){var i;if(e.label)return e.label;const r=(i=this.stateObj(e.entity))==null?void 0:i.attributes.friendly_name;return typeof r=="string"&&r!==""?r:e.entity}};Wo.cardType="";let gh=Wo;const se=t=>C(x(t)),Le={w:120,h:84,frame:5,rail:3,rider:26},xe={w:80,h:60,frame:4,rail:2,rider:20},yh=t=>t.h-2*t.frame-t.rail,wh=t=>t.layout==="big"?"big":"medium",$h="I can't reach this shutter";function tr(t){const e=t.status==="offline",i=t.status==="moving",r=e?"Offline":i?t.state==="closing"?"Closing\u2026":"Opening\u2026":t.status==="open"?"Open":"Closed",n=100-(t.pos??(t.status==="open"?100:0)),o=Number.isFinite(n)?Math.min(100,Math.max(0,n)):100;return{label:r,level:e?"alert":i?"watch":"fine",shutterPct:o,unroll:o/100,bubble:e&&t.state!=="unknown"?$h:null}}function xh(t,e){const i=t.posText===null?null:`${t.posText}%`;return t.status==="open"?i??e.label:t.status==="moving"&&i!==null?`${e.label} ${i}`:e.label}const kh={offline:"offline",moving:"busy",open:"happy",closed:"asleep"};function vh(t){const e=t.filter(i=>i.status==="offline").length;return t.length>0&&e===t.length?"offline":e>0?"worried":t.some(i=>i.status==="moving")?"busy":t.some(i=>i.status==="open")?"happy":"asleep"}const Ch=90,ai=t=>Math.round(t*100)/100,ir=class extends gh{connectedCallback(){super.connectedCallback(),D()}renderWindow(e,i,r){const n=i.shutterPct/100,o=ai(n*yh(r)),s=kh[e.status];return m`<div class="window" aria-hidden="true">
      <div class="glass">
        <div class="cloud"></div>
        <div class="shutter" style=${H({transform:`scaleY(${ai(n)})`})}></div>
        <div class="rail" style=${H({transform:`translateY(${o}px)`})}></div>
      </div>
      <div class="rider" style=${H({transform:`translateY(${o}px)`})}>
        ${to(X({domain:"cover"}),s,r.rider)}
      </div>
    </div>`}renderToggles(e,i){const r=e.auto_entity,n=e.lock_entity;if(!r&&!n)return d;const o=(s,a,c,h)=>m`<button
        class="brick-btn ${c}"
        aria-pressed=${h===void 0?d:h?"true":"false"}
        ${G({tap:()=>this.toggle(s)})}
      >
        ${a}
      </button>`;return m`<div class="toggles">
      ${r?o(r,"Auto",i.autoOn?"lit":"off",i.autoOn):d}
      ${n?o(n,i.locked?"Locked":"Unlocked",i.locked?"off":"lit"):d}
    </div>`}renderCoverButtons(e,i,r,n){const o=(s,a,c,h)=>m`<button
        class="brick-btn ${h}"
        ?disabled=${i.disabled[c]}
        aria-label="${a} ${r}"
        ${G({tap:()=>this.coverCommand(e.entity,c)})}
      >
        <span class="glyph" aria-hidden="true">${s}</span>${n?` ${a}`:d}
      </button>`;return m`<div class="cover-btns">
      ${o("\u25B2","Open","open","go")} ${o("\u25A0","Stop","stop","neutral")}
      ${o("\u25BC","Close","close","close")}
    </div>`}renderBar(e,i){return oi({pct:e.pos,level:i.level,label:i.label,valueText:e.posText===null?void 0:`${e.posText}%`})}renderRowName(e,i,r){const n=()=>De(this,e.entity),o=m`<span class="row-name-text">${i}</span>`;return m`<div class="row-name" title=${r?i:d} ${G({tap:n})}>${o}</div>`}renderBigRow(e,i){const r=tr(i),n=this.rowName(e);return m`<div class="row ${i.status}">
      ${this.renderRowName(e,n,!1)}
      <div class="row-main">
        ${this.renderWindow(i,r,Le)} ${this.renderCoverButtons(e,i,n,!0)}
      </div>
      ${this.renderBar(i,r)} ${this.renderToggles(e,i)}
    </div>`}renderMediumRow(e,i){const r=tr(i),n=this.rowName(e);return m`<div class="row ${i.status}">
      ${this.renderWindow(i,r,xe)}
      <div class="row-head">
        ${this.renderRowName(e,n,!0)}<span class="row-value">${xh(i,r)}</span>
      </div>
      ${this.renderBar(i,r)}
      <div class="row-ctrls">
        ${this.renderCoverButtons(e,i,n,!1)} ${this.renderToggles(e,i)}
      </div>
    </div>`}renderBody(){const e=this.config,i=wh(e),r=e.rows.map(g=>({r:g,m:this.rowModel(g)})),n=r.map(g=>g.m),o=n.map(tr),s=X({domain:"cover"}),a=o.length?o.reduce((g,k)=>g+k.unroll,0)/o.length:1,c=o.findIndex(g=>g.bubble!==null),h=c<0?null:o[c].bubble,f=h===null?null:`${this.rowName(r[c].r)}: ${h}`,b=this.source.value.trim(),w=vh(n);return m`${he(s,w,{pose:{unroll:a},walk:!0,bubble:f,subtitle:`${e.title??"Shutters"}${b?` \xB7 ${b}`:""}`})}
      <div class="rows ${i}">
        ${r.map(({r:g,m:k})=>i==="big"?this.renderBigRow(g,k):this.renderMediumRow(g,k))}
      </div>`}};ir.cardType="boberopia-covers",ir.styles=[q,ge,yt,de,pe,ue,M`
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
        width: ${Le.w}px;
        height: ${Le.h}px;
        border: ${Le.frame}px solid ${se("wood")};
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
        height: ${Le.rail}px;
        background: ${se("outline")};
      }
      .rider {
        position: absolute;
        top: ${ai(Le.rail/2-Le.rider/2)}px;
        right: 8px;
        width: ${Le.rider}px;
        height: ${Le.rider}px;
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
        margin-top: ${(Ch-xe.h)/2}px;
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
        top: ${ai(xe.rail/2-xe.rider/2)}px;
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
    `];let Ro=ir;P({type:Ro.cardType,name:"Boberopia Covers",description:"Shutters with a window that shows their real position, and Rollipede rolling along"},Ro,O);function K(t){return typeof t=="object"&&t!==null&&!Array.isArray(t)}function li(t){return Array.isArray(t)?t.filter(e=>K(e)&&typeof e.name=="string"&&e.name!==""):[]}function ot(t,e,i){var r;const n=e?(r=t==null?void 0:t.states[e])==null?void 0:r.attributes:void 0;return K(n)?n[i]:void 0}function Ko(t){const e=Number(t);return Number.isFinite(e)?e:0}function rr(t){return typeof t=="string"||typeof t=="number"?String(t):""}function Ah(t,e){const i=new Map;for(const r of li(e))i.set(r.name,r);return li(t).map(r=>{const n=i.get(r.name),o=rr(r.state).toLowerCase(),s=rr(r.health).toLowerCase(),a=rr(r.status),c=o==="restarting"||s==="unhealthy"||a.toLowerCase().includes("unhealthy");return{name:r.name,state:o,health:s,status:a,bad:c,cpu:Ko(n==null?void 0:n.cpu_percent),mem:Ko(n==null?void 0:n.memory_usage_mib)}}).sort((r,n)=>Number(n.bad)-Number(r.bad)||+(n.state==="running")-+(r.state==="running")||n.cpu-r.cpu)}function Mh(t){return{total:t.length,running:t.filter(e=>e.state==="running").length,faults:t.filter(e=>e.bad).length,cpuSum:t.reduce((e,i)=>e+i.cpu,0),memSumMiB:t.reduce((e,i)=>e+i.mem,0)}}function Fh(t,e,i){const r=Ah(t,e),n=Mh(r);return{rows:r.map(o=>{const s=o.state==="running";return{...o,kind:o.bad?"fault":s?"running":"other",running:s,healthText:o.health&&o.health!=="none"?o.health:null,cpuText:N(i,o.cpu,1),memText:N(i,Math.round(o.mem),0,{grouping:!1})}}),summary:n,cpuSumText:N(i,n.cpuSum,1),memSumGiBText:N(i,n.memSumMiB/1024,2,{grouping:!1})}}const Xo=class extends j{static getConfigForm(){return{schema:[$("title"),I("containers_entity"),I("stats_entity")],computeLabel:B,computeHelper:e=>e.name==="containers_entity"?"Sensors with a `containers` attribute list; stats join by container name.":void 0}}static getStubConfig(e){const i=Kt(e,"sensor","containers");return{type:`custom:${this.cardType}`,containers_entity:i??"sensor.docker_containers",stats_entity:"sensor.docker_container_stats"}}validateConfig(e){if(!e.containers_entity)throw new Error("containers_entity is required")}watchedEntities(){const e=this.config;return[e.containers_entity,e.stats_entity].filter(i=>!!i)}getCardSize(){return 4}getGridOptions(){return{columns:12,rows:"auto"}}tableModel(){const e=this.config;return Fh(ot(this.hass,e.containers_entity,"containers"),ot(this.hass,e.stats_entity,"containers"),this.hass)}};Xo.cardType="";let Th=Xo;const Re=t=>C(x(t)),Eh="I can't reach this device",nr=24,Lh="No container data";function zh(t){return Math.max(0,Math.min(8,Math.round(t/25*8)))}const Sh=Object.freeze({fault:"r",running:"g",other:"d"}),Nh=t=>t.state?Pe(t.state):"?",Oh=t=>t.healthText?Pe(t.healthText):"\u2014",Dh=t=>t.running&&!t.bad?"happy":"worried";function jh(t){const e=new Map;return t.map(i=>{const r=e.get(i.name)??0;return e.set(i.name,r+1),{key:r?`${i.name}#${r}`:i.name,row:i}})}const or=t=>typeof t=="string"?t:void 0;function Ih(t,e,i,r){var n;const o=or(i==null?void 0:i.attributes.friendly_name)||r,s=i==null?void 0:i.state;if(s===void 0||te(s)==="offline")return{mood:"offline",bubble:s==="unknown"?null:`${o}: ${Eh}`};if(!e.rows.length)return{mood:"offline",bubble:null};const a=((n=t.say)==null?void 0:n.call(t,{state:s,attrs:i==null?void 0:i.attributes,name:o}))??null;return{mood:e.summary.faults||a!==null?"worried":"happy",bubble:a}}const Bh=["#","","Container","State","Health","CPU","Mem","Status"],sr=class Dr extends Th{connectedCallback(){super.connectedCallback(),D()}resident(e,i){const r=W(this.config),n=r?le().find(s=>s.id===r):void 0;if(n)return n;const o=i==null?void 0:i.attributes;return X({cardType:Dr.cardType,domain:e.split(".")[0],deviceClass:or(o==null?void 0:o.device_class),icon:or(o==null?void 0:o.icon),entityId:e})}renderRow(e,i){const r=Sh[e.kind],n=Oh(e),o=`${e.cpuText}%`,s=`${e.memText}M`,a=zh(e.cpu),c=ie(this.hass,{entity:this.config.containers_entity,cardType:Dr.cardType,creature:W(this.config),mood:Dh(e),size:nr}),h=`cpu ${o} \xB7 mem ${s} \xB7 ${n} \xB7 ${e.status}`;return m`<div class="drow ${e.kind} ${e.bad?"bad":""}">
      <span class="cell xs d num">${String(i+1).padStart(2,"0")}</span>
      ${c}
      <span class="cell dname ell" title=${e.name}
        >${e.bad?m`<span class="mark r alarm">▲</span> `:d}${e.name}</span
      >
      <span class="state ${r} ${e.bad?"alarm":""}">● ${Nh(e)}</span>
      <span class="cell xs d ell" title=${n}>${n}</span>
      <span class="cell xs cpu"
        ><span class="bar" data-cells=${a}
          ><span class="fill" style=${H({width:`${a*12.5}%`})}></span></span
        ><span class="w num">${o}</span></span
      >
      <span class="cell xs c num">${s}</span>
      <span class="cell xs d ell" title=${e.status}>${e.status}</span>
      <span class="sm-only d ell" title=${h}
        >cpu <span class="w">${o}</span> · mem <span class="c">${s}</span> · ${n} ·
        ${e.status}</span
      >
    </div>`}renderBody(){const e=this.config,i=e.containers_entity,r=this.tableModel(),{rows:n,summary:o}=r,s=this.stateObj(i),a=this.resident(i,s),c=Ih(a,r,s,i);return m`${he(a,c.mood,{walk:!1,bubble:c.bubble})}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title||"Containers"}</span>
          <span class="source summary"
            >${Zi(o.total,"container")} · <span class="g">${o.running} up</span> ·
            ${o.faults?m`<span class="r alarm">${Zi(o.faults,"fault")}</span>`:"no faults"}
            · cpu <span class="w">${r.cpuSumText}%</span> · mem
            <span class="c">${r.memSumGiBText}G</span></span
          >
        </div>
        <div class="procs">
          <div class="drow head">${Bh.map(h=>m`<span>${h}</span>`)}</div>
          ${n.length?Ee(jh(n),h=>h.key,(h,f)=>this.renderRow(h.row,f)):m`<div class="empty">${Lh}</div>`}
        </div>
      </div>`}};sr.cardType="boberopia-docker-table",sr.styles=[q,de,pe,ue,re,qe,oe,M`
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
          22px ${nr}px minmax(0, 1.6fr) 104px 76px minmax(0, 1.3fr)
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
        border-top: 2px dashed ${Re("beige")};
      }
      .drow.bad {
        background: ${Re("peach")};
      }
      .drow.head {
        min-height: 0;
        padding-bottom: 4px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${Re("muted")};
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
        color: ${Re("muted")};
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
        border: 2px solid ${Re("outline")};
        border-radius: 999px;
        overflow: hidden;
      }
      .fill {
        display: block;
        height: 100%;
        background: ${Re("fine")};
      }
      .sm-only {
        display: none;
      }
      .empty {
        color: ${Re("muted")};
        font-weight: 500;
      }
      /* Narrow: head, name and state on the first line; the numbers below, muted. */
      @container (max-width: 599px) {
        .drow {
          grid-template-columns: ${nr}px minmax(0, 1fr) auto;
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
    `];let Jo=sr;P({type:Jo.cardType,name:"Boberopia Docker Table",description:"Containers in rows with a Rackoon head each, faults first, then by CPU"},Jo,O);const Ph=["on","none","home","running","ok"],qh=25;function ci(t){return typeof t=="number"?String(t):typeof t=="string"&&t!==""?t:null}function _o(t,e){return typeof e=="number"&&Number.isFinite(e)?N(t,e):ci(e)}function Hh(t,e,i){const r=(ci(e)??"").toLowerCase();if(Ph.includes(r))return"good";if(r==="off"){const n=ci(t)??"";return i.some(o=>n.startsWith(o))?"quiet":"bad"}return"other"}function es(t){if(!K(t)||typeof t.t!="string")return;const e=new Date(t.t);return Number.isNaN(e.getTime())?void 0:e}function Uh(t,e,i,r){if(!Array.isArray(t))return[];let n="";const o=[];for(const s of t.slice(0,i)){const a=es(s);if(!a||!K(s))continue;const c=a.toDateString();o.push({at:a,newDay:c!==n,label:ci(s.name||s.id),from:_o(r,s.from),to:_o(r,s.to),status:Hh(s.id,s.to,e)}),n=c}return o}function Qh(t,e){const i=Array.isArray(t)?t.map(es).find(r=>r!==void 0):void 0;return i?Math.max(0,Math.round((e-i.getTime())/6e4)):null}const ts=class extends j{static getConfigForm(){return{schema:[$("title"),I("entity"),Ce("rows",{min:1,max:200})],computeLabel:B,computeHelper:e=>e.name==="entity"?'Sensor with an `events` attribute: [{t, id, name, from, to}], newest first. `quiet` (entity id prefixes whose "off" is normal) is YAML-only.':void 0}}static getStubConfig(e){return{type:`custom:${this.cardType}`,entity:Kt(e,"sensor","events")??"sensor.event_log"}}validateConfig(e){if(!e.entity)throw new Error("entity is required");if(e.quiet!=null&&!(Array.isArray(e.quiet)&&e.quiet.every(i=>typeof i=="string")))throw new Error("quiet must be a list of entity id prefixes (strings)")}tickMs(){return 6e4}getCardSize(){return 4}getGridOptions(){return{columns:12,rows:"auto"}}logModel(e){const i=this.config,r=ot(this.hass,i.entity,"events"),n=typeof i.rows=="number"&&i.rows>0?i.rows:qh;return{lines:Uh(r,i.quiet??[],n,this.hass),lastMinutes:Qh(r,e)}}};ts.cardType="";let Gh=ts;const ae=t=>C(x(t)),Zh="Event log",Yh="Waiting for the first state change",Vh="I can't read the log",Wh=Object.freeze({good:"g",bad:"r",quiet:"d",other:"a"}),is=t=>t===null?"\u2014":Pe(t);function Rh(t,e){const i={time:qi(e,t.at,!0),label:t.label??"?",from:is(t.from),to:is(t.to),cls:Wh[t.status],status:t.status};return t.newDay&&(i.daySep=Rp(e,t.at)),i}function Kh(t){return t===null?"no events yet":t<60?`last ${t}m ago`:t<1440?`last ${Math.round(t/60)}h ago`:`last ${Math.round(t/1440)}d ago`}function Xh(t,e){const i=new Map;return t.map((r,n)=>{const o=`${e[n].at.getTime()}|${r.label}|${r.to}`,s=i.get(o)??0;return i.set(o,s+1),{key:s?`${o}#${s}`:o,line:r}})}const ar=t=>typeof t=="string"?t:void 0;function Jh(t,e,i){const r=t==null?void 0:t.state;if(r===void 0||te(r)==="offline"){const n=ar(t==null?void 0:t.attributes.friendly_name)||e;return{mood:"offline",bubble:r==="unknown"?null:`${n}: ${Vh}`}}return{mood:i?"happy":"asleep",bubble:null}}const lr=class xa extends Gh{connectedCallback(){super.connectedCallback(),D()}resident(e,i){const r=W(this.config),n=r?le().find(s=>s.id===r):void 0;if(n)return n;const o=i==null?void 0:i.attributes;return X({cardType:xa.cardType,domain:e.split(".")[0],deviceClass:ar(o==null?void 0:o.device_class),icon:ar(o==null?void 0:o.icon),entityId:e})}renderLine(e){const i=`${e.from} \u2192 ${e.to}`;return m`${e.daySep?m`<div class="daysep"><span>${e.daySep}</span></div>`:d}
      <div class="row ${e.cls==="r"?"bad":""}">
        <span class="dot ${e.status}" aria-hidden="true"></span>
        <span class="d time">${e.time}</span>
        <span class="label ell" title=${e.label}>${e.label}</span>
        <span class="arrow ell" title=${i}
          ><span class="d">${e.from} →</span> <span class="to ${e.cls}">${e.to}</span></span
        >
      </div>`}renderBody(){var e;const i=this.config,r=this.logModel(Date.now()),n=r.lines.map(b=>Rh(b,this.hass)),o=Xh(n,r.lines),s=this.stateObj(i.entity),a=Jh(s,i.entity,n.length),c=Math.max(8,...n.map(b=>b.time.length)),h=H({"--boberopia-time-w":`${c}ch`}),f=this.resident(i.entity,s);return m`${he(f,a.mood,{bubble:a.bubble,cue:f.id==="quillow"?(e=o[0])==null?void 0:e.key:void 0})}
      <div class="titled">
        <div class="title">
          <span class="title-text">${i.title||Zh}</span>
          <span class="source"
            >${Zi(n.length,"event")} · ${Kh(r.lastMinutes)}</span
          >
        </div>
        <div class="log" style=${h}>
          ${n.length?Ee(o,b=>b.key,b=>this.renderLine(b.line)):m`<div class="empty">${Yh}</div>`}
        </div>
      </div>`}};lr.cardType="boberopia-event-log",lr.styles=[q,de,pe,ue,qe,oe,M`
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
    `];let rs=lr;P({type:rs.cardType,name:"Boberopia Event Log",description:"A log of state changes with day labels and a status bullet per row, with Quillow"},rs,O);function _h(t,e,i){if(!t.entity||!e)return null;const r=e.attributes,n=e.state==="on",o=e.state==="unavailable"||e.state==="unknown",s=Number(r.percentage)||0,a=Number(r.percentage_step)||0,c=a>0&&a<100?Math.round(100/a):0,h=c&&s?Math.round(s/a):0,f=typeof r.preset_mode=="string"?r.preset_mode:"",b=r.preset_modes;return{entityId:t.entity,on:n,dead:o,status:o?"offline":n?"on":"standby",mode:n?f?"preset":s?"manual":"on":"off",pct:s,pctText:N(i,s,0),step:a,n:c,lvl:h,preset:f,presets:(t.presets??(Array.isArray(b)?b:[])).map(String),speeds:t.speeds!==!1&&c>0}}function em(t,e){const i=Math.round(100/e);return Math.min(100,Math.floor(100*t/i))}const ns=class extends j{static getConfigForm(){return{schema:[I(),$("title"),$("source"),Rt("speeds")],computeLabel:B,computeHelper:e=>e.name==="entity"?"Presets are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["fan"]);return{type:`custom:${this.cardType}`,entity:i??"fan.example"}}validateConfig(e){if(e.presets!=null&&!Array.isArray(e.presets))throw new Error("presets must be a list")}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}model(){return _h(this.config,this.stateObj(),this.hass)}call(e,i,r={}){e.dead||Ie(this.hass,"fan",i,{entity_id:e.entityId,...r})}togglePower(e){this.call(e,e.on?"turn_off":"turn_on")}setSpeed(e,i){this.call(e,"set_percentage",{percentage:em(i,e.step)})}setPreset(e,i){this.call(e,"set_preset_mode",{preset_mode:i})}};ns.cardType="";let tm=ns;const ke=t=>C(x(t)),im="I can't reach this device",rm=Object.freeze({offline:"Offline",on:"On",standby:"Off"}),os=t=>t.replace(/_/g," ");function nm(t){switch(t.mode){case"off":return"--";case"preset":return me(os(t.preset));case"manual":return`Manual ${t.pctText}%`;case"on":return"On"}}function om(t){return(t?2.6-2.2*t/100:4.5).toFixed(2)}const di=t=>typeof t=="string"?t:void 0;function sm(t,e,i){var r;const n=di(e==null?void 0:e.attributes.friendly_name)||i,o=e==null?void 0:e.state;if(o===void 0||te(o)==="offline")return{mood:"offline",bubble:o==="unknown"?null:`${n}: ${im}`,walk:!1};const s=((r=t.say)==null?void 0:r.call(t,{state:o,attrs:e==null?void 0:e.attributes,name:n}))??null;return s!==null?{mood:"worried",bubble:s,walk:!1}:o==="on"?{mood:"busy",bubble:null,walk:!0}:{mood:"asleep",bubble:null,walk:!1}}const am=["mint","butter","peach","sky"],lm="M50 50 C50 34 58 18 76 14 C80 30 70 46 50 50 Z",cm="#D9D2C8",cr=class ka extends tm{connectedCallback(){super.connectedCallback(),D()}resident(e,i){const r=di(this.config.creature),n=r?le().find(s=>s.id===r):void 0;if(n)return n;const o=i==null?void 0:i.attributes;return X({cardType:ka.cardType,domain:e.split(".")[0],deviceClass:di(o==null?void 0:o.device_class),icon:di(o==null?void 0:o.icon),entityId:e})}delayFor(e,i){var r;if(!e)return this.spin=void 0,"";if(((r=this.spin)==null?void 0:r.spinS)!==i){const n=(Date.now()/1e3%Number(i)).toFixed(2);this.spin={spinS:i,delay:`-${n}s`}}return this.spin.delay}renderWheel(e){const i=!e||e.dead,r=!!(e!=null&&e.on),n=om((e==null?void 0:e.pct)??0),o=this.delayFor(r,n),s=H({"--boberopia-spin":`${n}s`,"--boberopia-spin-delay":o||void 0});return m`<div class="wheel ${r?"spin":"off"}" style=${s} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <g class="blades">
          ${am.map((a,c)=>u`<path d=${lm} transform="rotate(${c*90} 50 50)" fill=${i?cm:x(a)}
                stroke="#5A4636" stroke-width="3" stroke-linejoin="round"></path>`)}
        </g>
        <circle cx="50" cy="50" r="8" fill="#FFF8EC" stroke="#5A4636" stroke-width="3"></circle>
      </svg>
    </div>`}renderControls(e){const{on:i,dead:r,n,lvl:o,preset:s}=e;return m`<div class="controls">
      <button
        class="brick-btn pwr ${i?"lit":"off"}"
        aria-pressed=${i?"true":"false"}
        ?disabled=${r}
        ${G({tap:()=>this.togglePower(e)})}
      >
        ⏻ ${i?"On":"Off"}
      </button>
      ${e.speeds?m`<div class="speeds" role="group" aria-label="Speed">
              ${Array.from({length:n},(a,c)=>c+1).map(a=>m`<button
                    class="brick-btn speed ${i&&a<=o?"lit":"neutral"}"
                    aria-label="Speed ${a} of ${n}"
                    aria-pressed=${i&&!s&&o===a?"true":"false"}
                    ?disabled=${r}
                    ${G({tap:()=>this.setSpeed(e,a)})}
                  >
                    ${a}
                  </button>`)}
            </div>`:d}
      ${e.presets.length?m`<div class="presets">
              ${e.presets.map(a=>m`<button
                    class="brick-btn preset ${i&&s===a?"lit":"neutral"}"
                    aria-pressed=${i&&s===a?"true":"false"}
                    ?disabled=${r}
                    ${G({tap:()=>this.setPreset(e,a)})}
                  >
                    ${me(os(a))}
                  </button>`)}
            </div>`:d}
    </div>`}renderBody(){const e=this.config,i=e.entity,r=this.model();let n=d;if(i){const a=this.stateObj(),c=this.resident(i,a),h=sm(c,a,i);n=he(c,h.mood,{walk:h.walk,bubble:h.bubble})}const o=i?m`<span class="source link" ${G({tap:()=>De(this,i)})}
          >${e.source||i} ⋯</span
        >`:d,s=(r==null?void 0:r.status)??"offline";return m`${n}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title??"Fan"}</span>
          ${o}
        </div>
        <div class="fan-main">
          ${this.renderWheel(r)}
          <div class="fan-info">
            <div class="label">Status</div>
            <div class="status ${s}">${r?rm[s]:"No entity"}</div>
            ${r?m`<div class="label">Mode</div>
                    <div class="mode ${r.on?"":"idle"}">${nm(r)}</div>`:d}
            ${r!=null&&r.n?m`<div class="label">Speed ${r.on&&r.lvl?`${r.lvl}/${r.n}`:"--"}</div>
                    ${r.speeds?d:m`<div class="meter">
                            ${Array.from({length:r.n},(a,c)=>m`<i class=${r.on&&c<r.lvl?"lit":""}></i>`)}
                          </div>`}`:d}
          </div>
        </div>
        ${r?this.renderControls(r):d}
      </div>`}};cr.cardType="boberopia-fan",cr.styles=[q,ge,de,pe,ue,oe,M`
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
    `];let ss=cr;P({type:ss.cardType,name:"Boberopia Fan",description:"A fan or air purifier with a turning pinwheel, speed bricks and presets, with Breezle"},ss,O);function dm(t,e,i){const r=e==null?void 0:e.attributes.entity_picture;return{src:typeof r=="string"&&r&&!i.has(r)?r:void 0,label:t.label||t.entity,updated:e==null?void 0:e.state}}const as=class extends j{constructor(){super(...arguments),this.failed=new Set}static getConfigForm(){return{schema:[$("title"),$("min")],computeLabel:B,computeHelper:e=>e.name==="title"?"Images are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["image"])??"image.example";return{type:`custom:${this.cardType}`,title:"SNAPSHOTS",images:[{entity:i,label:"last"}]}}validateConfig(e){if(!Array.isArray(e.images))throw new Error("images must be a list");if(e.images.some(i=>!(i!=null&&i.entity)))throw new Error("each image needs an entity")}watchedEntities(){return this.config.images.map(e=>e.entity)}tickMs(){return Ni}getCardSize(){return 1+Math.ceil(this.config.images.length/3)*2}getGridOptions(){return{columns:12,rows:"auto"}}shotModel(e){var i;return dm(e,(i=this.hass)==null?void 0:i.states[e.entity],this.failed)}pictureFailed(e){this.failed.add(e),this.requestUpdate()}openImage(e){De(this,e.entity)}};as.cardType="";let pm=as;const ze=t=>C(x(t)),ls="Snapshots",cs="No data",ds="120px",um="I can't see anything";function hm(t,e){const i=co(t,e);return i?`${i.value}${i.unit} ago`:cs}function mm(t,e){const i=t.filter(r=>{var n;return Jt(r.entity,(n=r.stateObj)==null?void 0:n.state)});if(i.length){const r=i.length===1?i[0].shot.label:e;return{mood:i.length===t.length?"offline":"worried",bubble:`${r}: ${um}`}}return{mood:t.some(r=>r.shot.src)?"happy":"asleep",bubble:null}}const dr=class va extends pm{connectedCallback(){super.connectedCallback(),D()}resident(){const e=W(this.config),i=e?le().find(o=>o.id===e):void 0;if(i)return i;const r=this.config.images,n=r.length?r[0].entity:void 0;return X({cardType:va.cardType,domain:n==null?void 0:n.split(".")[0],entityId:n})}renderShot(e,i,r){const{src:n,label:o,updated:s}=i,a=hm(s,r);return m`<div
      class="shot"
      aria-label=${`${o}, ${a}`}
      ${G({tap:()=>this.openImage(e)})}
    >
      <div class="pic">
        ${n?m`<img
                src=${n}
                loading="lazy"
                alt=""
                @error=${()=>{this.pictureFailed(n)}}
              />`:d}
        <span class="empty" aria-hidden=${n?"true":d}>${cs}</span>
      </div>
      <div class="cap">
        <span class="label" title=${o}>${o}</span><span class="age">${a}</span>
      </div>
    </div>`}renderBody(){const e=this.config,i=Date.now(),r=e.images.map(s=>{var a;return{im:s,entity:s.entity,shot:this.shotModel(s),stateObj:(a=this.hass)==null?void 0:a.states[s.entity]}}),n=mm(r,e.title||ls),o=H({"--boberopia-min":e.min||ds});return m`${he(this.resident(),n.mood,{walk:!1,bubble:n.bubble})}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title||ls}</span>
          <span class="source">Tap to open</span>
        </div>
        <div class="gallery" style=${o}>
          ${r.map(s=>this.renderShot(s.im,s.shot,i))}
        </div>
      </div>`}};dr.cardType="boberopia-gallery",dr.styles=[q,de,pe,ue,oe,M`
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
          minmax(min(100%, var(--boberopia-min, ${C(ds)})), 1fr)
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
        background: ${ze("wood")};
        border: 3px solid ${ze("outline")};
        border-radius: 10px;
        box-shadow: 0 4px 0 ${ze("outline")};
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .shot:active {
        transform: translateY(4px);
        box-shadow: 0 0 0 ${ze("outline")};
      }
      .shot:focus-visible {
        outline: 3px solid ${ze("skyDark")};
        outline-offset: 2px;
      }
      .pic {
        position: relative;
        display: grid;
        place-items: center;
        aspect-ratio: 4 / 3;
        overflow: hidden;
        border: 2px solid ${ze("outline")};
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
        background: ${ze("cream")};
        border: 2px solid ${ze("outline")};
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
        color: ${ze("muted")};
        font-variant-numeric: tabular-nums;
      }
      /* The press squash eases only when motion is welcome. */
      @media (prefers-reduced-motion: no-preference) {
        .shot {
          transition: transform 80ms ease-out;
        }
      }
    `];let ps=dr;P({type:ps.cardType,name:"Boberopia Gallery",description:"Snapshot images in brick frames with their age, with Hootle; tap to open"},ps,O);function fm(t,e){if(t===null)return"off";const i=r=>r!=null&&(e.invert?t<=r:t>=r);return i(e.bad)?"bad":i(e.warn)?"warn":"ok"}function bm(t,e=100){return t===null?0:Math.max(0,Math.min(1,t/(e||100)))}function us(t,e){var i;const r=parseFloat(((i=t==null?void 0:t.states[e])==null?void 0:i.state)??"");return Number.isNaN(r)?null:r}function gm(t,e){const i=us(e,t.entity);return{level:fm(i,t),pct:bm(i,t.max),valueText:i===null?null:N(e,Math.round(i),0),unit:t.unit??null,label:t.label??""}}function ym(t,e){const i=n=>{const o=us(e,n);if(t.format==="rate")return nu(e,o);if(t.decimals!==void 0&&o!==null)return N(e,o,t.decimals);const s=e==null?void 0:e.states[n];return s?ri(e,s):null},r=t.entities??(t.entity?[t.entity]:[]);return{label:t.label??"",values:r.map(i),unit:t.unit??"",cls:t.cls??null}}const hs=t=>t??[],ms=class extends j{static getConfigForm(){return{schema:[$("title"),$("source")],computeLabel:B,computeHelper:e=>e.name==="title"?"Items and footer are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["sensor"]);return{type:`custom:${this.cardType}`,title:"GAUGES",items:[{entity:i??"sensor.example",label:"VALUE",warn:70,bad:90}]}}validateConfig(e){if(!Array.isArray(e.items))throw new Error("items must be a list");if(e.items.some(i=>!(i!=null&&i.entity)))throw new Error("each item needs an entity");if(e.footer!==void 0&&!Array.isArray(e.footer))throw new Error("footer must be a list")}watchedEntities(){const e=this.config.items.map(i=>i.entity);for(const i of hs(this.config.footer))i&&(i.entity&&e.push(i.entity),e.push(...i.entities??[]));return e}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}gauges(){return this.config.items.map(e=>gm(e,this.hass))}footer(){return hs(this.config.footer).filter(e=>e!==null).map(e=>ym(e,this.hass))}};ms.cardType="";let wm=ms;const pi=t=>C(x(t)),$m="I can't reach this device",xm=Dt;function km(t){return{pct:Math.round(t.pct*1e3)/10,level:xm[t.level],valueText:t.valueText===null?"--":`${t.valueText}${t.unit??"%"}`}}function vm(t){return t.values.map(e=>e??"--").join(" ")}const ui=t=>typeof t=="string"?t:void 0;function Cm(t,e,i,r){var n;const o=ui(i==null?void 0:i.attributes.friendly_name)||r,s=i==null?void 0:i.state;if(s===void 0||te(s)==="offline")return{mood:"offline",bubble:s==="unknown"?null:`${o}: ${$m}`};const a=((n=t.say)==null?void 0:n.call(t,{state:s,attrs:i==null?void 0:i.attributes,name:o}))??null;return{mood:e.some(c=>c.level==="bad")||a!==null?"worried":"happy",bubble:a}}const pr=class Ca extends wm{connectedCallback(){super.connectedCallback(),D()}willUpdate(e){super.willUpdate(e),this.toggleAttribute("data-quiet",this.config.items.length===0)}resident(e,i){const r=ui(this.config.creature),n=r?le().find(s=>s.id===r):void 0;if(n)return n;const o=i==null?void 0:i.attributes;return X({cardType:Ca.cardType,domain:e.split(".")[0],deviceClass:ui(o==null?void 0:o.device_class),icon:ui(o==null?void 0:o.icon),entityId:e})}renderGauge(e){const i=km(e);return m`<div class="gauge ${i.level}">
      ${oi({pct:i.pct,level:i.level,label:e.label,valueText:i.valueText})}
    </div>`}renderFooter(e){const i=e.label?m`<span class="foot-label">${e.label}</span> `:d;return m`<span class="foot"
      >${i}<span class=${e.cls??"w"}>${vm(e)}${e.unit}</span></span
    >`}renderBody(){var e;const i=this.config,r=this.gauges(),n=i.items.map((c,h)=>({it:c,m:r[h]})),o=this.footer();let s=d;const a=(e=i.items[0])==null?void 0:e.entity;if(a){const c=this.stateObj(a),h=this.resident(a,c),f=Cm(h,r,c,a);s=he(h,f.mood,{pose:{value:r[0].pct},walk:!1,bubble:f.bubble})}return m`${s}
      <div class="titled">
        ${nt(i.title??"Gauges",i.source)}
        <div class="gauges">
          ${Ee(n,(c,h)=>`${h}:${c.it.entity}`,c=>this.renderGauge(c.m))}
        </div>
        ${o.length?m`<div class="footer">${o.map(c=>this.renderFooter(c))}</div>`:d}
      </div>`}};pr.cardType="boberopia-gauges",pr.styles=[q,de,pe,ue,yt,qe,oe,M`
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
        color: ${pi("muted")};
      }
      .gauge.alert .energy-value {
        color: ${pi("alert")};
      }
      .footer {
        display: flex;
        flex-wrap: wrap;
        gap: 6px 14px;
        margin-top: 12px;
        padding-top: 8px;
        border-top: 2px dashed ${pi("beige")};
        font-size: 13px;
      }
      .foot-label {
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        color: ${pi("muted")};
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
    `];let fs=pr;P({type:fs.cardType,name:"Boberopia Gauges",description:"Gauges as energy bars with warn and bad thresholds, and Peeplet keeping watch"},fs,O);function st(t,e){const i=e?t==null?void 0:t.states[e]:void 0;return i?i.state:"unknown"}const hi=t=>t??[];function bs(t){return t==null||t===""?NaN:Number(t)}const Am=["none","unknown","unavailable",""];function Mm(t,e){const i=[];for(const r of hi(e.checks)){if(!(r!=null&&r.entity))continue;const n=st(t,r.entity);(r.bad?it(r.bad).includes(n):n!==(it(r.ok)[0]??"on"))&&i.push({kind:"check",text:r.message||r.entity})}for(const r of hi(e.limits)){if(!(r!=null&&r.entity))continue;const n=parseFloat(st(t,r.entity)),o=(f,b)=>b?parseFloat(st(t,b))+(bs(r.offset)||0):bs(f),s=o(r.min,r.min_entity),a=o(r.max,r.max_entity),c=!Number.isNaN(s)&&n<=s,h=!Number.isNaN(a)&&n>=a;!Number.isNaN(n)&&(c||h)&&i.push({kind:"limit",text:r.message||r.entity})}if(e.problems_entity){const r=st(t,e.problems_entity);Am.includes(r)||i.push({kind:"fault",state:r})}return i}function Fm(t,e){return!e.health_entity||st(t,e.health_entity)==="on"}function Tm(t,e,i){const r=Mm(t,e);return{ok:Fm(t,e)&&r.length===0,issues:r,uptime:e.uptime_entity?st(t,e.uptime_entity):null,timeText:ho(t,i,!0)}}const gs=class extends j{constructor(){super(...arguments),this.meta=new kt(this,()=>{var e;return{hass:this.hass,template:(e=this.maybeConfig)==null?void 0:e.meta}})}static getConfigForm(){return{schema:[$("prompt"),$("command"),$("tagline"),$("meta"),I("health_entity"),I("problems_entity"),I("uptime_entity"),Rt("sweep")],computeLabel:B,computeHelper:e=>e.name==="prompt"?"Checks and limits are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["binary_sensor"]);return{type:`custom:${this.cardType}`,health_entity:i??"binary_sensor.healthy"}}validateConfig(e){if(e.checks!==void 0&&!Array.isArray(e.checks))throw new Error("checks must be a list");if(e.limits!==void 0&&!Array.isArray(e.limits))throw new Error("limits must be a list")}watchedEntities(){const e=this.config,i=[e.entity,e.health_entity,e.problems_entity,e.uptime_entity];for(const r of hi(e.checks))i.push(r==null?void 0:r.entity);for(const r of hi(e.limits))i.push(r==null?void 0:r.entity,r==null?void 0:r.min_entity,r==null?void 0:r.max_entity);return i.filter(r=>!!r)}tickMs(){return 1e3}getCardSize(){return 3}getGridOptions(){return{columns:"full",rows:"auto"}}healthDown(){var e;const i=this.config.health_entity,r=i?(e=this.hass)==null?void 0:e.states[i]:void 0;return!!r&&r.state!=="on"}metaText(){return this.meta.value}model(){return Tm(this.hass,this.config,new Date)}};gs.cardType="";let Em=gs;const ne=t=>C(x(t)),ur=Object.freeze({tagline:"Boberopia",prompt:"",command:"Status"});function Lm(t){return t.kind==="fault"?`Fault: ${Pe(t.state)}`:t.text}const zm=u`
  <path d="M4 26 Q4 8 26 4 Q26 24 4 26 Z" fill="#B5DC8A" stroke="#5A4636" stroke-width="2.2"
    stroke-linejoin="round"></path>
  <path d="M5 25 Q12 15 21 9" fill="none" stroke="#5A4636" stroke-width="1.8"
    stroke-linecap="round"></path>
  <path d="M11 18 L10 13 M15 14 L18 15" fill="none" stroke="#6CB86A" stroke-width="1.8"
    stroke-linecap="round"></path>`,hr=class extends Em{connectedCallback(){super.connectedCallback(),D()}cardClass(){return this.healthDown()?"bad":""}renderBody(){const e=this.config,i=this.model(),r=e.prompt??ur.prompt,n=i.ok?m`<span class="pill ok">All good</span>`:m`<span class="pill bad">Needs a look</span>
          <span class="issues"
            >${i.issues.map(Lm).join(" \xB7 ")||"Health check failed"}</span
          >`,o=i.uptime!==null?m`<span class="up">Uptime <span class="uptime">${Pe(i.uptime)}</span> ·</span>`:d;return m`<div class="top">
        <span>${e.tagline??ur.tagline}</span>
        <span class="meta">${this.metaText()}</span>
      </div>
      <div class="title">
        <svg class="leaf" viewBox="0 0 30 30" width="26" height="26" aria-hidden="true">
          ${zm}
        </svg>
        <span class="title-text"
          >${r?m`<span class="prompt">${r}</span> `:d}${e.command??ur.command}</span
        >
      </div>
      <div class="status">
        <span class="verdict">${n}</span
        ><span class="stamp">${o}<span class="time">${i.timeText}</span></span>
      </div>
      <span class="ledge" aria-hidden="true"></span>`}};hr.cardType="boberopia-header",hr.styles=[q,M`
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
        border-top: 3px solid ${ne("outline")};
        background-color: ${ne("wood")};
        background-image:
          linear-gradient(90deg, ${ne("outline")} 2px, transparent 2px),
          linear-gradient(
            0deg,
            transparent 5px,
            ${ne("outline")} 5px,
            ${ne("outline")} 6px,
            transparent 6px
          );
        background-size:
          28px 100%,
          100% 100%;
      }
      ha-card.bad .ledge {
        background-color: ${ne("alert")};
      }
      .top {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        gap: 2px 12px;
        font-size: 12px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${ne("muted")};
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
        color: ${ne("muted")};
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
        border: 2px solid ${ne("outline")};
        border-radius: 999px;
      }
      .pill.ok {
        background: ${ne("mint")};
      }
      /* Coral text stays bold. */
      .pill.bad {
        background: ${ne("alert")};
        color: #ffffff;
      }
      .issues {
        min-width: 0;
        color: ${ne("alert")};
        font-weight: 700;
        overflow-wrap: anywhere;
      }
      /* The uptime and the time each stay on one line; between them the stamp may wrap. */
      .stamp {
        display: flex;
        flex-wrap: wrap;
        gap: 0 6px;
        min-width: 0;
        color: ${ne("muted")};
        font-weight: 500;
      }
      .stamp > span {
        white-space: nowrap;
      }
      .uptime {
        color: ${ne("skyDark")};
        font-weight: 600;
      }
    `];let ys=hr;P({type:ys.cardType,name:"Boberopia Header",description:"A section title on a brick ledge with a leaf, the verdict and the time"},ys,O);function Sm(t,e,i,r){const n=t.attribute?e==null?void 0:e.attributes[t.attribute]:e==null?void 0:e.state,o=!!t.attribute&&(n==null||n===""),s=Yp(n),a=o?"--":s??"unavailable",c=t.format==="ago"?"ago":t.format==="date"?"date":t.scale!==void 0||t.decimals!==void 0||t.format==="raw"?"value":"state";let h,f=null;if(o)h=null;else if(c==="ago")h=s??null,f=co(s,i);else if(c==="date")h=Kp(r,a)??a;else if(t.scale!==void 0||t.decimals!==void 0){const g=parseFloat(a);h=Number.isNaN(g)?a:N(r,g*(t.scale??1),t.decimals??0)}else c==="state"?h=(t.attribute?typeof n=="number"&&Number.isFinite(n):e!==void 0&&go(e))?typeof n=="number"?N(r,n):bo(r,a):a:h=a;const b=it(t.good).includes(a)?"good":it(t.bad).includes(a)?"bad":["unavailable","unknown","--"].includes(a)?"dead":"normal",w=o?"":t.unit??(t.attribute||t.format==="ago"||t.format==="date"?"":(e==null?void 0:e.attributes.unit_of_measurement)??"");return{text:h,kind:c,ago:f,unit:w,status:b}}const ws=class extends j{static getConfigForm(){return{schema:[$("title"),$("source")],computeLabel:B,computeHelper:e=>e.name==="title"?"Rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=Di(e,["sensor"]);return{type:`custom:${this.cardType}`,title:"STATUS",rows:i?[{entity:i,label:"Value"}]:[]}}validateConfig(e){if(!Array.isArray(e.rows))throw new Error("rows must be a list");if(e.rows.some(i=>!(i!=null&&i.entity)||!i.label))throw new Error("each row needs entity and label")}watchedEntities(){return this.config.rows.map(e=>e.entity)}tickMs(){return this.config.rows.some(e=>e.format==="ago")?Ni:null}getCardSize(){return 1+Math.ceil(this.config.rows.length/2)}getGridOptions(){return{columns:12,rows:"auto"}}rowModel(e,i){var r;return Sm(e,(r=this.hass)==null?void 0:r.states[e.entity],i,this.hass)}openRow(e,i){Rn(e.currentTarget,{entity:i.entity,tap_action:{action:"more-info"}},"tap")}onRowKey(e,i){e.key!=="Enter"&&e.key!==" "||(e.preventDefault(),this.openRow(e,i))}};ws.cardType="";let Nm=ws;const He=t=>C(x(t));function Om(t,e){switch(t.kind){case"state":return me(e.replace(/_/g," "));case"ago":return t.ago?t.ago.justNow?"Just now":`${t.ago.value}${t.ago.unit} ago`:me(e);case"date":case"value":return e}}function Dm(t){return{text:t.text===null?"--":Om(t,t.text),unit:t.unit,status:t.status}}function jm(t){return t==="bad"?"worried":t==="dead"?"offline":"happy"}const mr=class Aa extends Nm{connectedCallback(){super.connectedCallback(),D()}renderRow(e,i,r){const{text:n,unit:o,status:s}=Dm(this.rowModel(e,r)),a=o?`${n} ${o}`:n,c=i===0?ie(this.hass,{entity:e.entity,cardType:Aa.cardType,creature:W(this.config),mood:jm(s)}):d;return m`<div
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
        >${n}${o?m` <span class="unit">${o}</span>`:d}</span
      >
    </div>`}renderBody(){const e=this.config,i=Date.now();return m`<div class="titled">
      ${nt(e.title??"Status",e.source)}
      ${Ee(e.rows,(r,n)=>`${n}:${r.entity}`,(r,n)=>this.renderRow(r,n,i))}
    </div>`}};mr.cardType="boberopia-kv",mr.styles=[q,re,je,oe,M`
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
        border-top: 2px dashed ${He("beige")};
        border-radius: 0;
      }
      .kv-row.with-head {
        grid-template-columns: auto minmax(0, 1fr) minmax(0, max-content);
      }
      .kv-row:hover {
        background: ${He("skyLight")};
      }
      .kv-row:focus-visible {
        outline: 3px solid ${He("skyDark")};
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
        color: ${He("muted")};
        font-weight: 500;
      }
      .val {
        text-align: end;
        font-weight: 700;
      }
      .val.good {
        color: ${He("leafInk")};
      }
      /* Coral text stays bold. */
      .val.bad {
        color: ${He("alert")};
        font-weight: 700;
      }
      .val.dead {
        color: ${He("muted")};
        font-weight: 500;
      }
      .unit {
        font-weight: 500;
        color: ${He("muted")};
      }
    `];let $s=mr;P({type:$s.cardType,name:"Boberopia Key/Value",description:"Labels and values in rows with a creature head; tap a row to open its entity"},$s,O);function Im(t,e,i){var r;const n=e?(r=i==null?void 0:i.states[e])==null?void 0:r.state:void 0,o=parseFloat(n??"");return Number.isNaN(o)?null:N(i,o*(t.scale??1),t.decimals??0)}const xs=class extends j{static getConfigForm(){return{schema:[$("title"),$("source")],computeLabel:B,computeHelper:e=>e.name==="title"?"Columns and rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(){return{type:`custom:${this.cardType}`,title:"STATS",columns:["TODAY","WEEK"],rows:[]}}validateConfig(e){if(!Array.isArray(e.columns))throw new Error("columns must be a list");if(!Array.isArray(e.rows))throw new Error("rows must be a list");if(e.rows.some(i=>!i||!Array.isArray(i.entities)))throw new Error("each row needs an entities list")}watchedEntities(){return this.config.rows.flatMap(e=>e.entities.filter(i=>!!i))}getCardSize(){return 1+Math.ceil((this.config.rows.length+1)/2)}getGridOptions(){return{columns:12,rows:"auto"}}cell(e,i){return Im(e,i,this.hass)}columnCount(){return Math.max(this.config.columns.length,1)}};xs.cardType="";let Bm=xs;const Ue=t=>C(x(t)),Pm=t=>t??"--",qm=24,Hm=t=>t.entities.find(e=>!!e),Um=t=>t.some(e=>e!==null)?"happy":"offline",fr=class Ma extends Bm{connectedCallback(){super.connectedCallback(),D()}renderCell(e,i,r){const n=Pm(i),o=i!==null&&e.unit?e.unit:"",s=o?`${n} ${o}`:n,a=i===null?"missing":e.cls||"w";return m`<span
      class="cell ${i===null?"missing":""}"
      title=${r?`${r}: ${s}`:s}
    >
      <span class="cap">${r}</span>
      <span class="num ${a}"
        >${n}${o?m`<span class="unit"> ${o}</span>`:d}</span
      >
    </span>`}renderRow(e){const i=this.config.columns,r=e.entities.map(o=>this.cell(e,o)),n=ie(this.hass,{entity:Hm(e),cardType:Ma.cardType,creature:W(this.config),mood:Um(r),size:qm});return m`<div class="row mrow">
      <span class="rlabel">${n}<span class="lbl" title=${e.label}>${e.label}</span></span>
      ${r.map((o,s)=>this.renderCell(e,o,s<i.length?i[s]:""))}
    </div>`}renderBody(){const e=this.config,i={"--boberopia-cols":String(this.columnCount())};return m`<div class="titled">
      ${nt(e.title??"Stats",e.source)}
      <div class="matrix" style=${H(i)}>
        <div class="row head mrow">
          <span></span
          >${e.columns.map(r=>m`<span class="col" title=${r}>${r}</span>`)}
        </div>
        ${Ee(e.rows,(r,n)=>`${n}:${r.label}`,r=>this.renderRow(r))}
      </div>
    </div>`}};fr.cardType="boberopia-matrix",fr.styles=[q,re,qe,oe,M`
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
        color: ${Ue("muted")};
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
        color: ${Ue("ink")};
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
        border: 2px solid ${Ue("outline")};
        border-radius: 8px;
        box-shadow: 0 2px 0 ${Ue("outline")};
      }
      .cell.missing {
        background: ${Ue("beige")};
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
        color: ${Ue("muted")};
        font-weight: 500;
      }
      .unit {
        font-size: 11px;
        font-weight: 500;
        color: ${Ue("muted")};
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
          color: ${Ue("muted")};
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
      }
    `];let ks=fr;P({type:ks.cardType,name:"Boberopia Matrix",description:"A table of numbers as small bricks, one row per metric with a creature head"},ks,O);function Qm(t,e,i,r,n){return Math.min(r,Math.max(i,+(t+e).toFixed(n)))}function vs(t,e){if(t==null||t==="")return e;const i=Number(t);return Number.isFinite(i)?i:e}function Cs(t){const e=t==null||t===""?NaN:Number(t);return Number.isFinite(e)&&e>0?e:void 0}function Gm(t,e,i){if(!t.entity||!e)return null;const r=e.attributes,n=parseFloat(e.state),o=Number.isNaN(n),s=Cs(t.step)??Cs(r.step)??1,a=vs(r.min,-1/0),c=vs(r.max,1/0),h=(String(s).split(".")[1]??"").length;return{entityId:t.entity,name:t.name||r.friendly_name||t.entity,value:o?null:n,valueText:o?null:N(i,n,h),unit:typeof r.unit_of_measurement=="string"&&r.unit_of_measurement!==""?r.unit_of_measurement:null,step:s,range:Number.isFinite(a)&&Number.isFinite(c)?{min:a,max:c}:null,canDecrease:!o&&!(n<=a),canIncrease:!o&&!(n>=c),next:f=>o?null:Qm(n,f,a,c,h)}}const As=class extends j{static getConfigForm(){return{schema:[I(),$("name"),Ce("step")],computeLabel:B}}static getStubConfig(e){const i=J(e,["number","input_number"]);return{type:`custom:${this.cardType}`,entity:i??"number.example"}}getCardSize(){return 2}getGridOptions(){return{columns:12,rows:"auto"}}model(){return Gm(this.config,this.stateObj(),this.hass)}stepBy(e,i){const r=e.next(i);r!==null&&Ie(this.hass,e.entityId.split(".")[0],"set_value",{entity_id:e.entityId,value:r})}};As.cardType="";let Zm=As;const at=t=>C(x(t));function Ym(t){return(t==null?void 0:t.value)==null?"offline":"happy"}const br=class Fa extends Zm{connectedCallback(){super.connectedCallback(),D()}head(e){const i=this.config.entity;return i?ie(this.hass,{entity:i,cardType:Fa.cardType,creature:W(this.config),mood:Ym(e)}):d}renderBody(){const e=this.model();if(!e)return m`<div class="head-row">${this.head(e)}<span class="none">No entity</span></div>`;const i=e.entityId,r=e.range?` \xB7 ${N(this.hass,e.range.min)}\u2013${N(this.hass,e.range.max)}`:"";return m`<div class="head-row">
        ${this.head(e)}
        <span class="head-text" title=${`${e.name}${r}`}
          ><span class="name small-name">${e.name}</span>${r?m`<span class="range">${r}</span>`:d}</span
        >
      </div>
      <div class="step">
        <button
          class="brick-btn neutral minus"
          aria-label="Decrease ${e.name}"
          ?disabled=${!e.canDecrease}
          ${G({tap:()=>this.stepBy(e,-e.step)})}
        >
          −
        </button>
        <div
          class="step-val ${e.valueText===null?"missing":""}"
          aria-label="${e.name}: ${e.valueText??"--"}${e.unit?` ${e.unit}`:""}"
          ${G({tap:()=>De(this,i)})}
        >
          <span>${e.valueText??"--"}</span>
          ${e.unit?m`<span class="unit">${e.unit}</span>`:d}
        </div>
        <button
          class="brick-btn neutral plus"
          aria-label="Increase ${e.name}"
          ?disabled=${!e.canIncrease}
          ${G({tap:()=>this.stepBy(e,e.step)})}
        >
          +
        </button>
      </div>`}};br.cardType="boberopia-number",br.styles=[q,ge,re,je,M`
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
        color: ${at("muted")};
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
        border: 2px dashed ${at("beige")};
        border-radius: 10px;
        font-size: 19px;
        font-weight: 700;
        color: ${at("skyDark")};
        overflow-wrap: anywhere;
        text-align: center;
        cursor: pointer;
        touch-action: manipulation;
        -webkit-tap-highlight-color: transparent;
      }
      .step-val.missing {
        color: ${at("muted")};
      }
      .unit {
        font-size: 13px;
        font-weight: 500;
        color: ${at("muted")};
      }
      /* Coral text stays bold. */
      .none {
        color: ${at("alert")};
        font-weight: 700;
      }
    `];let Ms=br;P({type:Ms.cardType,name:"Boberopia Number",description:"A stepper with \u2212 and + bricks and a creature head for number entities"},Ms,O);const gr=["s","m","l"],Fs=["spin","float","pulse"],Vm=["title","source","body","icon","icon_color","icon_anim"],Wm=["title","source","body"],At=t=>typeof t=="string"?t:typeof t=="number"||typeof t=="boolean"?String(t):"",Ts=class extends j{constructor(){super(...arguments),this.templates=Object.fromEntries(Vm.map(e=>[e,new kt(this,()=>{var i;return{hass:this.hass,template:At((i=this.maybeConfig)==null?void 0:i[e])}})]))}static getConfigForm(){return{schema:[$("title"),$("source",{multiline:!0}),$("body",{multiline:!0}),tt(),$("icon_color"),gt("icon_anim",[...Fs]),I(),gt("size",[...gr]),Ae("tap_action"),Ae("hold_action")],computeLabel:B,computeHelper:e=>e.name==="source"||e.name==="body"?Lo:void 0}}static getStubConfig(){return{type:`custom:${this.cardType}`,title:"PANEL",body:"hello"}}validateConfig(e){const i=this.constructor.cardType;if(Wm.every(n=>At(e[n])===""))throw new Error(`${i}: set at least one of title, source, body`);const r=e.size;if(r!=null&&!gr.includes(r))throw new Error(`${i}: size must be one of ${gr.join(", ")} (got ${JSON.stringify(r)})`)}size(){return this.config.size??"m"}hasHead(){return At(this.config.title)!==""||At(this.config.source)!==""}hasBody(){return At(this.config.body)!==""}fieldText(e){return this.templates[e].value}iconModel(){const e=this.fieldText("icon").trim();if(e==="")return null;const i=this.fieldText("icon_anim").trim();return{icon:e,color:this.fieldText("icon_color").trim(),anim:Fs.includes(i)?i:""}}getCardSize(){return this.hasBody()?3:1}getGridOptions(){return{columns:12,rows:"auto"}}};Ts.cardType="";let Rm=Ts;const Es=t=>C(x(t)),Km=new Set(["lightning","lightning-rainy","hail","exceptional"]),Xm="I can't reach this device",Jm=new Set(["on","cooking","preheating","heating","baking","frying","running","working","busy","drying","dehumidifying","humidifying","purifying","cleaning"]),mi=t=>typeof t=="string"?t:void 0;function _m(t,e,i){var r;const n=mi(e==null?void 0:e.attributes.friendly_name)||i,o=e==null?void 0:e.state;if(o===void 0||te(o)==="offline")return{mood:"offline",bubble:o==="unknown"?null:`${n}: ${Xm}`,walk:!1};if(i.startsWith("weather."))return{mood:Km.has(o.toLowerCase())?"worried":"happy",bubble:null,walk:!1};if(t.id==="tockle"&&Number.isFinite(Number(o))&&Number(o)>0)return{mood:"busy",bubble:null,walk:!1};const s=o.toLowerCase(),a=((r=t.say)==null?void 0:r.call(t,{state:o,attrs:e==null?void 0:e.attributes,name:n}))??null,c=a!==null&&hn.has(s)?"happy":te(o,{attention:a!==null,active:Jm.has(s)});return{mood:c,bubble:a,walk:c==="busy"}}const yr=class Ta extends Rm{connectedCallback(){super.connectedCallback(),D()}cardClass(){return"panel-card"}resident(e,i){const r=mi(this.config.creature),n=r?le().find(s=>s.id===r):void 0;if(n)return n;const o=i==null?void 0:i.attributes;return X({cardType:Ta.cardType,domain:e.split(".")[0],deviceClass:mi(o==null?void 0:o.device_class),icon:mi(o==null?void 0:o.icon),entityId:e})}willUpdate(e){super.willUpdate(e),this.setAttribute("data-size",this.size()),this.toggleAttribute("data-quiet",!this.config.entity)}renderTitleRow(){if(!this.hasHead())return d;const e=this.fieldText("title"),i=this.fieldText("source");return m`<div class="title${e?"":" source-only"}">
      ${e?m`<span class="title-text">${e}</span>`:d}
      ${i?m`<span class="source">${Wi(i)}</span>`:d}
    </div>`}sideIcon(){const e=this.iconModel();if(!e)return d;const i=Xt(e.color.trim()||void 0);return eo(e.icon,30,{cls:e.anim,style:i?{color:i}:{}})}renderBody(){const e=this.config.entity;let i=d;if(e){const a=this.stateObj(),c=this.resident(e,a),h=_m(c,a,e);i=he(c,h.mood,{walk:h.walk,bubble:h.bubble})}const r=this.renderTitleRow(),n=this.hasBody()?m`<div class="body">${Wi(this.fieldText("body"))}</div>`:d,o=this.sideIcon();let s;return o===d?s=m`${r}${n}`:n!==d?s=m`${r}
        <div class="with-icon">
          <div class="text">${n}</div>
          <div class="side">${o}</div>
        </div>`:s=m`<div class="with-icon">
        <div class="text">${r}</div>
        <div class="side">${o}</div>
      </div>`,m`${i}
      <div class="panel">${s}</div>`}};yr.cardType="boberopia-panel",yr.styles=[q,de,pe,ue,qe,M`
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
        color: ${Es("muted")};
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
        border-top: 2px dashed ${Es("beige")};
      }
    `];let Ls=yr;P({type:Ls.cardType,name:"Boberopia Panel",description:"A free-form text panel with live markup, and the appliance creature living on it"},Ls,O);const Mt=t=>typeof t=="string"&&t!==""?t:void 0;function zs(t,e){if(t==null||t===""||typeof t=="object"||typeof t=="boolean")return null;const i=Number(t);return Number.isFinite(i)?e(i):null}function ef(t,e,i,r){const n=li(i).find(f=>f.name===t)??{},o=li(e).find(f=>f.name===t)??{},s=(Mt(o.state)??Mt(n.state)??"unknown").toLowerCase(),a=(Mt(o.health)??"").toLowerCase(),c=s==="restarting"||a==="unhealthy",h=(Mt(o.status)??"").replace(/^Up /,"");return{state:s,health:a&&a!=="none"?a:null,status:c?"alarm":s==="running"?"running":"other",cpuText:zs(n.cpu_percent,f=>N(r,f,1)),memText:zs(n.memory_usage_mib,f=>N(r,Math.round(f),0,{grouping:!1})),uptime:h||null}}const tf='No default: the card never calls a service itself. Choose "Perform action" and add a confirmation in YAML, e.g. `tap_action: {action: perform-action, perform_action: rest_command.docker_restart, data: {name: web}, confirmation: {text: "Restart web?"}}`. Home Assistant asks first and runs it.',Ss=class extends j{static getConfigForm(){return{schema:[$("name"),tt(),$("container_name"),I("containers_entity"),I("stats_entity"),$("icon_color"),$("border_color"),Ae("tap_action"),Ae("hold_action")],computeLabel:B,computeHelper:e=>{switch(e.name){case"container_name":return"Container to show; defaults to `tap_action.data.name`.";case"containers_entity":return"Sensor with a `containers` attribute: [{name, state, health, status}].";case"stats_entity":return"Sensor with a `containers` attribute: [{name, cpu_percent, memory_usage_mib}].";case"tap_action":return tf;case"hold_action":return"Default: more-info of the containers sensor.";default:return}}}}static getStubConfig(e){return{type:`custom:${this.cardType}`,name:"Restart",container_name:"my-container",containers_entity:Kt(e,"sensor","containers")??"sensor.docker_containers",stats_entity:"sensor.docker_container_stats"}}validateConfig(e){if(!e.containers_entity)throw new Error("containers_entity is required");if(!e.stats_entity)throw new Error("stats_entity is required")}watchedEntities(){return[this.config.containers_entity,this.config.stats_entity]}defaultActions(){return{hold_action:{action:"more-info",entity:this.config.containers_entity}}}getCardSize(){return 1}getGridOptions(){return{columns:6,rows:1}}containerName(){var e;const i=this.config,r=(e=i.tap_action)==null?void 0:e.data;return i.container_name||(K(r)?Mt(r.name)??"":"")}model(){const e=this.config;return ef(this.containerName(),ot(this.hass,e.containers_entity,"containers"),ot(this.hass,e.stats_entity,"containers"),this.hass)}};Ss.cardType="";let rf=Ss;const fi=t=>C(x(t));function nf(t){const e=t.cpuText===null?"--":`${t.cpuText}%`,i=t.memText===null?"--":`${t.memText}M`;return{cls:t.status,text:`${me(t.state)}${t.health?` / ${t.health}`:""}`,sub:` \xB7 cpu ${e} \xB7 ${i}${t.uptime?` \xB7 ${t.uptime}`:""}`}}function Ns(t,e){return te(e)==="offline"||t.state==="unknown"?"offline":t.status==="alarm"?"worried":t.status==="running"?"happy":"asleep"}const wr=class Ea extends rf{connectedCallback(){super.connectedCallback(),D()}cardClass(){var e;const i=this.model();return`brick-btn ${Ns(i,(e=this.stateObj(this.config.containers_entity))==null?void 0:e.state)==="offline"?"dead":i.status==="alarm"?"alarm":""}`}cardStyle(){var e;const i=Xt(((e=this.config.border_color)==null?void 0:e.trim())||void 0);return{..._t(this.config.icon_color),...i?{"border-color":i}:{}}}renderBody(){var e;const i=this.config,r=this.model(),n=nf(r);return m`${ie(this.hass,{entity:i.containers_entity,icon:i.icon||void 0,cardType:Ea.cardType,creature:W(i),reaction:r.state,mood:Ns(r,(e=this.stateObj(i.containers_entity))==null?void 0:e.state)})}
      <span class="name small-name" title=${i.name??""}>${i.name??""}</span>
      <span class="details" title=${`${n.text}${n.sub}`}
        ><span class="st-${n.cls}">${n.text}</span><span class="sub">${n.sub}</span></span
      >`}};wr.cardType="boberopia-restart-button",wr.styles=[q,ge,re,je,ei,M`
      ha-card.brick-btn {
        grid-template-areas: 'i n' 'i details';
        grid-template-columns: auto minmax(0, 1fr);
        column-gap: 8px;
        row-gap: 1px;
        align-content: center;
        min-height: 50px;
      }
      ha-card.brick-btn.alarm {
        background: ${fi("peach")};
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
        color: ${fi("muted")};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      .st-running {
        color: ${fi("leafInk")};
        font-weight: 700;
      }
      /* Coral text stays bold. */
      .st-alarm {
        color: ${fi("alert")};
        font-weight: 700;
      }
    `];let Os=wr;P({type:Os.cardType,name:"Boberopia Restart Button",description:"A container restart brick with Rebootle, its live state, cpu, memory and uptime"},Os,O);function of(t,e){if(!t.entity||!e)return null;const i=e.attributes.options,r=t.options??(Array.isArray(i)?i:[]);return{entityId:t.entity,name:t.name||e.attributes.friendly_name||t.entity,state:e.state,stateText:e.state.replace(/_/g," "),dead:Be(e.state),options:r.map(n=>{const o=String(n);return{value:o,text:o.replace(/_/g," "),current:o===e.state}})}}const Ds=class extends j{static getConfigForm(){return{schema:[I(),$("name"),$("min")],computeLabel:B,computeHelper:e=>e.name==="entity"?"Options are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["select","input_select"]);return{type:`custom:${this.cardType}`,entity:i??"select.example"}}validateConfig(e){if(e.options!=null&&!Array.isArray(e.options))throw new Error("options must be a list")}getCardSize(){return 2}getGridOptions(){return{columns:12,rows:"auto"}}model(){return of(this.config,this.stateObj())}choose(e,i){Ie(this.hass,e.split(".")[0],"select_option",{entity_id:e,option:i})}};Ds.cardType="";let sf=Ds;const js=t=>C(x(t)),af="88px";function lf(t,e){return t||e.startsWith("input_select.")?i=>i:me}function cf(t){return!t||t.dead?"offline":"happy"}const $r=class La extends sf{connectedCallback(){super.connectedCallback(),D()}head(e){const i=this.config.entity;return i?ie(this.hass,{entity:i,cardType:La.cardType,creature:W(this.config),mood:cf(e)}):d}renderBody(){const e=this.model();if(!e)return m`<div class="head-row">${this.head(e)}<span class="none">No entity</span></div>`;const i=e.entityId,r=lf(this.config.options!=null,i),n=e.options.find(s=>s.current),o=n?r(n.text):me(e.stateText);return m`<div class="head-row">
        ${this.head(e)}
        <span class="name" title=${e.name} ${G({tap:()=>De(this,i)})}
          ><span class="small-name">${e.name}</span></span
        >
        <span class="current ${e.dead?"dead":""}" title=${o}>${o}</span>
      </div>
      <div
        class="seg"
        role="group"
        aria-label=${e.name}
        style=${H({"--boberopia-seg-min":this.config.min??af})}
      >
        ${e.options.map(s=>m`<button
              class="brick-btn ${e.dead?"off":s.current?"lit":"neutral"}"
              aria-pressed=${s.current?"true":"false"}
              ?disabled=${e.dead}
              ${G({tap:()=>this.choose(i,s.value)})}
            >
              ${r(s.text)}
            </button>`)}
      </div>`}};$r.cardType="boberopia-select",$r.styles=[q,ge,re,je,M`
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
        color: ${js("skyDark")};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
      /* Coral text stays bold. */
      .current.dead,
      .none {
        color: ${js("alert")};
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
    `];let Is=$r;P({type:Is.cardType,name:"Boberopia Select",description:"A wrapping row of option bricks with a creature head; the current one is butter"},Is,O);function Ft(t,e){if(t==null||t==="")return e;const i=Number(t);return Number.isFinite(i)?i:e}function Bs(t){return t==null?5:Math.max(0,Ft(t,0))}function bi(t,e){const i=e?t==null?void 0:t.attributes[e]:t==null?void 0:t.state;if(i==null||i==="")return null;const r=typeof i=="number"?i:typeof i=="string"?parseFloat(i):NaN;return Number.isFinite(r)?r:null}function df(t,e,i){const r=Bs(i.tolerance);if(t===null)return{level:"off",off:0,verdict:"no-data"};if(e===null)return{level:"ok",off:0,verdict:"no-target"};const n=t-e,o=i.direction==="below"?Math.max(0,n):i.direction==="above"?Math.max(0,-n):Math.abs(n),s=o<=r?"ok":o<2*r?"warn":"bad",a=o<=r?"on-target":t>e?"above":"below";return{level:s,off:o,verdict:a}}function pf(t,e,i,r){const n=bi(e,t.attribute||void 0),o=t.target===null||t.target===void 0?null:Ft(t.target,NaN);let s=o!==null&&!Number.isNaN(o)?o:bi(i,t.target_attribute||void 0),a=null;if(s===null&&t.target_attribute==="temperature"){const T=bi(i,"target_temp_low"),R=bi(i,"target_temp_high");T!==null&&R!==null&&(a=[T,R],s=(T+R)/2)}const c=Ft(t.min,0),h=Ft(t.max,100),f=a&&t.tolerance==null?Math.abs(a[1]-a[0])/2:Bs(t.tolerance),b=t.direction==="below"||t.direction==="above"?t.direction:"both",w=t.unit||((e==null?void 0:e.attributes.unit_of_measurement)??""),g=h-c,k=T=>g>0?+Math.max(0,Math.min(100,(T-c)/g*100)).toFixed(3):0,{level:E,verdict:Z}=df(n,s,{direction:b,tolerance:f}),Y=T=>N(r,T,Ft(t.decimals,0));let Q=null;if(s!==null){const T=k(b==="below"?c:s-f),R=k(b==="above"?h:s+f);Q={left:T,width:+(R-T).toFixed(3)}}return{value:n,valueText:n===null?null:Y(n),target:s,targetText:s===null?null:Y(s),range:a?{lowText:Y(a[0]),highText:Y(a[1])}:null,unit:w,level:E,verdict:Z,minText:N(r,c),maxText:N(r,h),valuePos:n===null?null:k(n),targetPos:s===null?null:k(s),band:Q}}const Ps=class extends j{static getConfigForm(){return{schema:[I(),I("target_entity"),$("title"),$("source"),$("attribute"),$("target_attribute"),Ce("target"),Ce("min"),Ce("max"),$("unit"),Ce("tolerance",{min:0}),Ce("decimals",{min:0,max:20}),gt("direction",["below","above","both"])],computeLabel:B}}static getStubConfig(e){return{type:`custom:${this.cardType}`,entity:J(e,["sensor"])??"sensor.example",target:50}}watchedEntities(){const e=this.config;return[e.entity,e.target_entity].filter(i=>!!i)}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}model(){const e=this.config;return pf(e,this.stateObj(),this.stateObj(e.target_entity),this.hass)}};Ps.cardType="";let uf=Ps;const _=t=>C(x(t)),hf="I can't reach this device",mf=Object.freeze({"no-data":"No data","no-target":"No target","on-target":"On target",above:"Above target",below:"Below target"}),ff=new Set(["heating","cooling","preheating","drying","defrosting"]),Tt=t=>typeof t=="string"?t:void 0;function bf(t,e,i,r,n){var o;const s=Tt(i==null?void 0:i.attributes.friendly_name)||n,a=i==null?void 0:i.state;if(a===void 0||te(a)==="offline")return{mood:"offline",bubble:a==="unknown"?null:`${s}: ${hf}`,walk:!1};const c=[i==null?void 0:i.attributes.hvac_action,r==null?void 0:r.attributes.hvac_action].map(Tt);if(a==="off"||c.includes("off"))return{mood:"asleep",bubble:null,walk:!1};const h=((o=t.say)==null?void 0:o.call(t,{state:a,attrs:i==null?void 0:i.attributes,name:s}))??null;return h!==null||e.level==="bad"?{mood:"worried",bubble:h,walk:!1}:c.some(f=>f!==void 0&&ff.has(f))?{mood:"busy",bubble:null,walk:!0}:{mood:e.value===null?"asleep":"happy",bubble:null,walk:!1}}const xr=class za extends uf{connectedCallback(){super.connectedCallback(),D()}willUpdate(e){super.willUpdate(e),this.toggleAttribute("data-quiet",!this.config.entity)}resident(e,i){const r=Tt(this.config.creature),n=r?le().find(s=>s.id===r):void 0;if(n)return n;const o=i==null?void 0:i.attributes;return X({cardType:za.cardType,domain:e.split(".")[0],deviceClass:Tt(o==null?void 0:o.device_class),icon:Tt(o==null?void 0:o.icon),entityId:e})}renderScale(e){const i=Dt[e.level];return m`<div class="scale">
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
                style=${H({width:`${e.valuePos}%`,background:an[i]})}
              ></div>`}
        ${e.targetPos===null?d:m`<div class="tick" style=${H({left:`${e.targetPos}%`})}></div>`}
      </div>
    </div>`}renderBody(){const e=this.config,i=this.model(),r=Dt[i.level];let n=d;if(e.entity){const s=this.stateObj(),a=this.resident(e.entity,s),c=bf(a,i,s,this.stateObj(e.target_entity),e.entity);n=he(a,c.mood,{walk:c.walk,bubble:c.bubble,cue:a.id==="thermole"&&i.value!==null?String(i.value):void 0})}const o=i.unit?m`<span class="sp-unit">${i.unit}</span>`:d;return m`${n}
      <div class="titled">
        ${nt(e.title??"Setpoint",e.source)}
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
          <span class="sp-verdict ${r}">${mf[i.verdict]}</span>
          <span class="sp-hi">${i.maxText}</span>
        </div>
      </div>`}};xr.cardType="boberopia-setpoint",xr.styles=[q,de,pe,ue,yt,oe,M`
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
        color: ${_("muted")};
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
        color: ${_("muted")};
      }
      .sp-side {
        margin-inline-start: auto;
        text-align: end;
      }
      .sp-tgt {
        font-size: 24px;
        font-weight: 700;
        line-height: 1.1;
        color: ${_("skyDark")};
      }
      .sp-range {
        font-size: 12px;
        color: ${_("muted")};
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
        background: ${_("mint")};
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
        color: ${_("skyDark")};
      }
      .scale .tick {
        position: absolute;
        top: -3px;
        bottom: -3px;
        width: 3px;
        transform: translateX(-50%);
        background: ${_("outline")};
        border-radius: 2px;
      }
      .sp-foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-top: 8px;
        font-size: 12px;
        color: ${_("muted")};
      }
      .sp-verdict {
        padding: 1px 10px;
        font-weight: 700;
        border: 2px solid ${_("outline")};
        border-radius: 999px;
        color: ${_("ink")};
        background: ${_("beige")};
        text-align: center;
      }
      .sp-verdict.fine {
        background: ${_("mint")};
      }
      .sp-verdict.watch {
        background: ${_("butter")};
      }
      .sp-verdict.alert {
        background: ${_("peach")};
        color: ${_("ink")};
      }
    `];let qs=xr;P({type:qs.cardType,name:"Boberopia Setpoint",description:"A value against its target on a scale with a tolerance band, with Thermole"},qs,O);const gf=["switch","light","input_boolean","fan","siren"],yf=["binary_sensor","sensor"],Hs=t=>t.split(".")[0];function Us(t){const e=Hs(t);return yf.includes(e)?null:gf.includes(e)?[e,"toggle"]:["homeassistant","toggle"]}function wf(t,e){const i={brightnessText:null,rgb:null};if(!t||Hs(t.entity_id)!=="light"||t.state!=="on")return i;const r=t.attributes.brightness,n=t.attributes.rgb_color;return{brightnessText:typeof r=="number"&&r?N(e,Math.round(r/2.55),0):null,rgb:Array.isArray(n)&&n.every(o=>typeof o=="number")?n:null}}function $f(t,e){var i;const r=t.entity?(i=e==null?void 0:e.states[t.entity])==null?void 0:i.state:void 0;return{label:t.label,tag:t.entity?{offline:Be(r),state:r??"unavailable"}:null,buttons:t.buttons.map(n=>{const o=e==null?void 0:e.states[n.entity];return{label:n.label,entity:n.entity,infoEntity:n.hold_entity||n.entity,on:(o==null?void 0:o.state)==="on",dead:Be(o==null?void 0:o.state),readOnly:Us(n.entity)===null,...wf(o,e)}})}}const Qs=class extends j{static getConfigForm(){return{schema:[$("title"),$("source"),$("min")],computeLabel:B,computeHelper:e=>e.name==="title"?"Rows are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["light","switch"])??"light.example";return{type:`custom:${this.cardType}`,rows:[{label:"LIGHTS",buttons:[{label:"MAIN",entity:i}]}]}}validateConfig(e){if(!Array.isArray(e.rows))throw new Error("rows must be a list");const i=e.rows;for(const r of i){if(!r||!Array.isArray(r.buttons))throw new Error("each row needs a buttons list");if(r.buttons.some(n=>!(n!=null&&n.entity)))throw new Error("each button needs an entity")}}watchedEntities(){const e=[];for(const i of this.config.rows){i.entity&&e.push(i.entity);for(const r of i.buttons)e.push(r.entity),r.hold_entity&&e.push(r.hold_entity)}return e}getCardSize(){return 1+this.config.rows.length}getGridOptions(){return{columns:12,rows:"auto"}}rowModels(){return this.config.rows.map(e=>$f(e,this.hass))}tapButton(e){const i=Us(e.entity);i?Ie(this.hass,i[0],i[1],{entity_id:e.entity}):this.holdButton(e)}holdButton(e){De(this,e.infoEntity)}};Qs.cardType="";let xf=Qs;const Se=t=>C(x(t)),kf="I can't reach these switches",vf=24;function Cf(t){return{brightness:t.brightnessText===null?"":` ${t.brightnessText}%`,rgb:t.rgb?`rgb(${t.rgb.join(",")})`:""}}function Af(t){return t.offline?{cls:"offline",text:"Offline"}:{cls:"online",text:me(t.state)}}function Mf(t,e,i){const r=t.flatMap(n=>n.buttons);return r.length>0&&r.every(n=>n.dead)?{mood:"offline",bubble:r.every(n=>{var o;return((o=i==null?void 0:i.states[n.entity])==null?void 0:o.state)==="unknown"})?null:`${e}: ${kf}`}:{mood:r.some(n=>!n.dead&&!n.readOnly&&n.on)?"happy":"asleep",bubble:null}}const kr=t=>typeof t=="string"?t:void 0;function Gs(t,e){var i;const r=(i=t==null?void 0:t.states[e])==null?void 0:i.attributes,n={domain:e.split(".")[0],deviceClass:kr(r==null?void 0:r.device_class),icon:kr(r==null?void 0:r.icon),entityId:e},o=X(n);return o.matches(n)>0?o.id:"plugsy"}function Ff(t,e){let i;for(const[r,n]of e.entries()){const o=Gs(t,n);if(r>0&&o!==i)return;i=o}if(i!==void 0)return le().find(r=>r.id===i)}const vr=class jr extends xf{connectedCallback(){super.connectedCallback(),D()}resident(e){const i=kr(this.config.creature),r=i?le().find(o=>o.id===i):void 0;if(r)return r;const n=e.flatMap(o=>o.buttons.map(s=>s.entity));return Ff(this.hass,n)??X({cardType:jr.cardType})}renderButton(e){const{brightness:i,rgb:r}=Cf(e),n=e.dead?"dead":e.on?"lit":"off";return m`<button
      class="brick-btn ${n} ${e.readOnly?"ro":""}"
      aria-pressed=${e.readOnly?d:e.on?"true":"false"}
      ?disabled=${e.dead}
      title=${e.entity}
      ${G({tap:()=>this.tapButton(e),hold:()=>this.holdButton(e)})}
    >
      ${ie(this.hass,{entity:e.entity,cardType:jr.cardType,creature:Gs(this.hass,e.entity),size:vf})}
      <span class="sw-text">${e.label}${i}</span>
      ${r?m`<span class="sw-dot" style=${H({background:r})}></span>`:d}
    </button>`}renderRow(e,i){const r=e.tag?Af(e.tag):null;return m`<div class="sw-row">
      <div class="sw-head">
        <span class="sw-label">${e.label}</span>
        ${r?m`<span class="sw-tag ${r.cls}">${r.text}</span>`:d}
      </div>
      <div class="sw-seg" style=${H({"--boberopia-sw-min":i})}>
        ${Ee(e.buttons,(n,o)=>`${o}:${n.entity}`,n=>this.renderButton(n))}
      </div>
    </div>`}renderBody(){const e=this.config,i=this.rowModels(),r=e.title??"Switchboard",n=Mf(i,r,this.hass),o=i.flatMap(s=>s.buttons).filter(s=>!s.readOnly&&!s.dead&&s.on).map(s=>s.entity);return m`${he(this.resident(i),n.mood,{bubble:n.bubble,active:o})}
      <div class="titled">
        ${nt(r,e.source)}
        ${i.map(s=>this.renderRow(s,e.min??"64px"))}
      </div>`}};vr.cardType="boberopia-switchboard",vr.styles=[q,ge,de,pe,ue,re,oe,M`
      .sw-row {
        padding: 10px 0;
      }
      .sw-row + .sw-row {
        border-top: 2px dashed ${Se("beige")};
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
        color: ${Se("muted")};
        overflow-wrap: anywhere;
      }
      .sw-tag {
        padding: 0 10px;
        font-size: 12px;
        font-weight: 700;
        line-height: 1.5;
        border: 2px solid ${Se("outline")};
        border-radius: 999px;
        background: ${Se("mint")};
      }
      .sw-tag.offline {
        background: ${Se("cream")};
        color: ${Se("alert")};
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
        background: ${Se("beige")};
        color: ${Se("muted")};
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
        border: 2px solid ${Se("outline")};
        border-radius: 50%;
      }
    `];let Zs=vr;P({type:Zs.cardType,name:"Boberopia Switchboard",description:"Rows of toggle bricks with a creature head each; tap toggles, hold opens the entity"},Zs,O);const Cr=["ok","warn","bad","off"],Ys=["label","value","sub","level","icon","icon_color","icon_anim"];function Tf(t,e){if(t.level)return t.level;if(!t.entity)return"ok";if(!e||Be(e.state))return"off";if(it(t.bad_states).includes(e.state))return"bad";if(it(t.good_states).includes(e.state))return"ok";const i=parseFloat(e.state);if(!Number.isNaN(i))if(t.invert){if(t.bad!=null&&i<=t.bad)return"bad";if(t.warn!=null&&i<=t.warn)return"warn"}else{if(t.bad!=null&&i>=t.bad)return"bad";if(t.warn!=null&&i>=t.warn)return"warn"}return"ok"}function Ef(t,e,i){let r;if(t.value!==void 0)r=t.value;else if(!e||Be(e.state))r=null;else{const n=t.unit??e.attributes.unit_of_measurement??"";r=Xp(fo(i,e,t.decimals),n)}return{level:Tf(t,e),label:t.label??(e==null?void 0:e.attributes.friendly_name)??t.entity??"",value:r,sub:t.sub??""}}const Vs=class extends j{constructor(){super(...arguments),this.templates=Object.fromEntries(Ys.map(e=>[e,new kt(this,()=>({hass:this.hass,template:this.templateOf(e)}))]))}static getConfigForm(){return{schema:[I(),$("label"),$("sub"),$("unit"),Ce("decimals",{min:0,max:6,step:1}),Ce("warn"),Ce("bad"),Rt("invert"),tt(),$("icon_color"),gt("icon_anim",["spin","float","pulse"]),Ae("tap_action")],computeLabel:B}}static getStubConfig(e){const i=Di(e,["sensor"]);return{type:`custom:${this.cardType}`,...i?{entity:i}:{},label:"Tile"}}templateOf(e){var i;const r=(i=this.maybeConfig)==null?void 0:i[e];return Ri(r)?r:void 0}resolved(){const e={...this.config},i=e;for(const r of Ys)this.templateOf(r)!==void 0&&(i[r]=this.templates[r].value.trim());return this.templateOf("level")!==void 0&&!Cr.includes(e.level??"off")&&(e.level="off"),e}validateConfig(e){const i=e.level;if(i!==void 0&&!Ri(i)&&!Cr.includes(i))throw new Error(`level must be one of ${Cr.join(", ")} (got ${JSON.stringify(i)})`)}defaultActions(){return{tap_action:{action:"more-info"}}}getGridOptions(){return{columns:6,rows:2}}model(e=this.resolved()){return Ef(e,this.stateObj(),this.hass)}};Vs.cardType="";let Lf=Vs;const Me=t=>C(x(t)),zf=Object.freeze({ok:"Fine",warn:"Keep an eye",bad:"Needs you",off:"Off"});function Sf(t,e,i){return t==="ok"?"happy":t==="warn"||t==="bad"?"worried":i&&te(e)==="offline"?"offline":"asleep"}const Ar=class Sa extends Lf{connectedCallback(){super.connectedCallback(),D()}cardClass(){return`lv-${this.model().level}`}cardStyle(){return _t(this.resolved().icon_color)}renderBody(){var e;const i=this.resolved(),r=this.model(i),n=ie(this.hass,{entity:i.entity,icon:i.icon||void 0,cardType:Sa.cardType,creature:W(i),mood:Sf(r.level,(e=this.stateObj())==null?void 0:e.state,i.entity)});return m`<span class="bar"></span>
      <div class="top">
        ${n}
        <span class="label small-name" title=${r.label}>${r.label}</span>
      </div>
      <div class="value ${r.value===null?"missing":""}" title=${r.value??"--"}>
        ${r.value??"--"}
      </div>
      <div class="sub" title=${r.sub||d}>${r.sub}</div>
      <span class="sr">${zf[r.level]}</span>`}};Ar.cardType="boberopia-tile",Ar.styles=[q,re,je,M`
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
        background: ${Me("butter")};
        border-right: 3px solid ${Me("outline")};
      }
      .lv-warn .bar {
        background: ${Me("watch")};
      }
      .lv-bad .bar {
        background: ${Me("alert")};
      }
      .lv-off .bar {
        background: ${Me("beige")};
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
        color: var(--boberopia-accent, ${Me("muted")});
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
        color: ${Me("heatInk")};
      }
      /* Coral text stays bold. */
      .lv-bad .value {
        color: ${Me("alert")};
        font-weight: 700;
      }
      .value.missing {
        color: ${Me("muted")};
      }
      .sub {
        min-height: 1.3em;
        font-size: 12px;
        color: ${Me("muted")};
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }
    `];let Ws=Ar;P({type:Ws.cardType,name:"Boberopia Tile",description:"A status tile with a creature head, its value and a level bar on the edge"},Ws,O);const Mr=t=>t??[],Fr=(t,e)=>e&&ri(t,t==null?void 0:t.states[e])||void 0,Rs=(t,e,i)=>{var r;const n=e?(r=t==null?void 0:t.states[e])==null?void 0:r.attributes[i]:void 0;return typeof n=="number"?n?N(t,n):void 0:n&&typeof n=="string"?n:void 0};function Nf(t,e){const i=e??{};return i.text||(i.attribute?Rs(t,i.entity,i.attribute):Fr(t,i.entity))||null}function Of(t,e){const i=e??{};return[i.sub,Fr(t,i.sub_entity),...Mr(i.sub_attributes).map(r=>r?Rs(t,i.entity,r):void 0)].filter(r=>!!r)}function Ks(t,e){const i=e??null;return{title:(i==null?void 0:i.title)??"",value:Nf(t,i),subParts:Of(t,i)}}function Df(t,e){const i=Mr(t.routes).filter(r=>r!==null).map(r=>({route:r,up:Fr(e,r.ok_entity)==="on",from:Ks(e,r.from),to:Ks(e,r.to)}));return{routes:i,down:i.filter(r=>!r.up).length}}const Xs=class extends j{static getConfigForm(){return{schema:[$("title"),$("note")],computeLabel:B,computeHelper:e=>e.name==="title"?"Routes are edited in YAML (use the code editor).":void 0}}static getStubConfig(e){const i=J(e,["binary_sensor"]);return{type:`custom:${this.cardType}`,title:"UPLINK.TRACE",routes:[{ok_entity:i??"binary_sensor.internet_ok",label:"CLEARNET",from:{title:"NODE",text:"home"},to:{title:"WAN",text:"internet"}}]}}validateConfig(e){if(e.routes!=null&&!Array.isArray(e.routes))throw new Error("routes must be a list")}watchedEntities(){const e=[];for(const i of Mr(this.config.routes))if(i){e.push(i.ok_entity);for(const r of[i.from,i.to])e.push(r==null?void 0:r.entity,r==null?void 0:r.sub_entity)}return e.filter(i=>!!i)}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}linkModel(){return Df(this.config,this.hass)}};Xs.cardType="";let jf=Xs;const fe=t=>C(x(t)),If="I can't reach this device",Bf="Link broken",Pf=t=>t.value??"--",qf=t=>t.subParts.join(" \xB7 "),Hf=t=>t?`${t} ${t===1?"link":"links"} down`:"All links up";function Uf(t){var e;return{cls:t.cls||"g",wire:Xt(((e=t.color)==null?void 0:e.trim())||void 0)??x("leafInk")}}const Tr=t=>typeof t=="string"?t:void 0;function Js(t,e){var i;return e.label||Tr((i=t==null?void 0:t.states[e.ok_entity])==null?void 0:i.attributes.friendly_name)||e.ok_entity}function Qf(t,e,i){var r,n;const o=h=>i==null?void 0:i.states[h.route.ok_entity],s=h=>{var f;return te((f=o(h))==null?void 0:f.state)==="offline"};if(e.length&&e.every(s)){const h=e[0];return{mood:"offline",bubble:((r=o(h))==null?void 0:r.state)==="unknown"?null:`${Js(i,h.route)}: ${If}`}}const a=e.filter(h=>!h.up);if(!a.length)return{mood:"happy",bubble:null};let c=null;for(const h of a){const f=o(h);if(!s(h)&&(c=((n=t.say)==null?void 0:n.call(t,{state:f==null?void 0:f.state,attrs:f==null?void 0:f.attributes,name:Js(i,h.route)}))??null,c!==null))break}return{mood:"worried",bubble:c}}const Er=class Na extends jf{connectedCallback(){super.connectedCallback(),D()}resident(){var e,i,r;const n=W(this.config),o=n?le().find(c=>c.id===n):void 0;if(o)return o;const s=(e=(this.config.routes??[]).find(c=>c==null?void 0:c.ok_entity))==null?void 0:e.ok_entity,a=s?(r=(i=this.hass)==null?void 0:i.states[s])==null?void 0:r.attributes:void 0;return X({cardType:Na.cardType,domain:s==null?void 0:s.split(".")[0],deviceClass:Tr(a==null?void 0:a.device_class),icon:Tr(a==null?void 0:a.icon),entityId:s})}renderNode(e,i,r){const n=Pf(e),o=qf(e);return m`<div class="node ${r?"down":""}">
      ${e.title?m`<div class="nt">${e.title}</div>`:d}
      <div class="nx ${i} ell" title=${n}>${n}</div>
      <div class="ns ell" title=${o}>${o}</div>
    </div>`}renderRoute(e){const{route:i,up:r}=e,{cls:n,wire:o}=Uf(i),s=r?i.label??"":Bf;return m`<div class="route ${r?"up":"down"}">
      ${this.renderNode(e.from,n,!1)}
      <div class="link">
        <div
          class="wire ${r?"flow":"broken"}"
          style=${H(r?{"--boberopia-wire":o}:{})}
        >
          ${r?m`<span class="pk"></span><span class="pk late"></span>`:d}
        </div>
        <div class="tag ${r?"":"r alarm"}" title=${s}>${s}</div>
      </div>
      ${this.renderNode(e.to,r?n:"r",!r)}
    </div>`}renderBody(){const e=this.config,{routes:i,down:r}=this.linkModel(),n=this.resident(),o=Qf(n,i,this.hass);return m`${he(n,o.mood,{walk:!1,bubble:o.bubble})}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title??"Uplink"}</span>
          <span class="source verdict"
            ><span class="${r?"r alarm":"g"}">${Hf(r)}</span></span
          >
        </div>
        ${Ee(i,(s,a)=>`${a}:${s.route.ok_entity}`,s=>this.renderRoute(s))}
        ${e.note?m`<div class="note ell" title=${e.note}>${e.note}</div>`:d}
      </div>`}};Er.cardType="boberopia-uplink",Er.styles=[q,de,pe,ue,qe,oe,M`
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
    `];let _s=Er;P({type:_s.cardType,name:"Boberopia Uplink",description:"Routes between two nodes on a wire that breaks when the link drops, with Wiffle"},_s,O);const Gf={start:"start",pause:"pause",dock:"return_to_base",stop:"stop",locate:"locate"};function ea(t,e){const i=t==="unavailable"||t==="unknown",r=t==="cleaning"||t==="mopping",n=t.includes("return"),o=t==="docked"||t==="charging",s=t==="error"||t==="problem",a=i?"offline":s?"error":r?"cleaning":n?"returning":o?"docked":"other",c=e===null||Number.isNaN(e)?"off":e<=15?"bad":e<=35?"warn":"ok";return{cleaning:r,returning:n,docked:o,err:s,dead:i,status:a,batteryLevel:c,disabled:{start:i||r,pause:i||!r&&!n,dock:i||o,stop:i||o,locate:i}}}function Zf(t,e,i,r,n){if(!t.entity||!e)return null;const o=t.battery_entity?i==null?void 0:i.state:e.attributes.battery_level,s=typeof o=="string"||typeof o=="number"?parseFloat(String(o)):NaN,a=Number.isNaN(s)?null:s;return{...ea(e.state,a),entityId:t.entity,state:e.state,battery:a,batteryText:a===null?null:N(n,Math.round(a),0),charging:(r==null?void 0:r.state)||null,locate:!!t.locate}}const ta=class extends j{static getConfigForm(){return{schema:[{name:"entity",selector:{entity:{domain:"vacuum"}}},$("title"),$("source"),I("battery_entity"),I("charging_entity"),Rt("locate")],computeLabel:B}}static getStubConfig(e){const i=J(e,["vacuum"]);return{type:`custom:${this.cardType}`,entity:i??"vacuum.example"}}getCardSize(){return 4}getGridOptions(){return{columns:12,rows:"auto"}}watchedEntities(){const e=this.config;return[e.entity,e.battery_entity,e.charging_entity].filter(i=>!!i)}model(){const e=this.config;return Zf(e,this.stateObj(),this.stateObj(e.battery_entity),this.stateObj(e.charging_entity),this.hass)}command(e,i){e.disabled[i]||Ie(this.hass,"vacuum",Gf[i],{entity_id:e.entityId})}};ta.cardType="";let Yf=ta;const Fe=t=>C(x(t)),Vf="I can't reach this device",ia=t=>me(t.replace(/_/g," ")),Wf=t=>t.dead?"Offline":ia(t.state),Rf=t=>t.batteryText===null?"--":`${t.batteryText}%`,Kf=t=>t.cleaning?"3":"1.6",Xf=Object.freeze([{cmd:"start",glyph:"\u25B6",word:"Start",fill:"go",on:t=>t.cleaning},{cmd:"pause",glyph:"\u275A\u275A",word:"Pause",fill:"neutral",on:t=>t.state==="paused"},{cmd:"dock",glyph:"\u2302",word:"Dock",fill:"neutral",on:t=>t.returning||t.docked},{cmd:"stop",glyph:"\u25A0",word:"Stop",fill:"neutral",on:()=>!1},{cmd:"locate",glyph:"\u25CE",word:"Locate",fill:"neutral",on:()=>!1}]),gi=t=>typeof t=="string"?t:void 0;function Jf(t,e,i){var r;const n=gi(e==null?void 0:e.attributes.friendly_name)||i,o=e==null?void 0:e.state;if(o===void 0||te(o)==="offline")return{mood:"offline",bubble:o==="unknown"?null:`${n}: ${Vf}`,walk:!1};const s=((r=t.say)==null?void 0:r.call(t,{state:o,attrs:e==null?void 0:e.attributes,name:n}))??null,{status:a}=ea(o,null);if(s!==null||a==="error")return{mood:"worried",bubble:s,walk:!1};switch(a){case"cleaning":case"returning":return{mood:"busy",bubble:null,walk:!0};case"docked":return{mood:"asleep",bubble:null,walk:!1};default:return{mood:"happy",bubble:null,walk:!1}}}const _f=[[30,36],[68,30],[72,62],[34,66],[56,44]],ra="#D9D2C8",na="#B9AFA3",Et="#5A4636",eb="#BFAE9C",Lr=class Oa extends Yf{connectedCallback(){super.connectedCallback(),D()}resident(e,i){const r=gi(this.config.creature),n=r?le().find(s=>s.id===r):void 0;if(n)return n;const o=i==null?void 0:i.attributes;return X({cardType:Oa.cardType,domain:e.split(".")[0],deviceClass:gi(o==null?void 0:o.device_class),icon:gi(o==null?void 0:o.icon),entityId:e})}puck(e,i,r){return u`<g class="puck">
      <circle cx=${e} cy=${i} r="10" fill=${r?ra:x("butter")} stroke=${Et}
        stroke-width="3"></circle>
      <circle cx=${e} cy=${i-1} r="4.5" fill=${r?na:x("cream")} stroke=${Et}
        stroke-width="2"></circle>
    </g>`}renderTile(e){const i=!e||e.dead,r=!!e&&(e.cleaning||e.returning),n=!!(e!=null&&e.docked),o=i?"offline":e.err?"error":r?"moving":"still",s=H({"--boberopia-lap":e&&r?`${Kf(e)}s`:void 0});return m`<div class="tile ${o}" style=${s} aria-hidden="true">
      <svg viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="48"
          r="34"
          fill=${i?ra:x("skyLight")}
          stroke=${Et}
          stroke-width="2.5"
        ></circle>
        <circle
          cx="50"
          cy="48"
          r="24"
          fill="none"
          stroke=${Et}
          stroke-opacity="0.25"
          stroke-width="2"
          stroke-dasharray="3 4"
        ></circle>
        ${r?_f.map(([a,c],h)=>u`<circle class="crumb" cx=${a} cy=${c} r="2.4" fill=${eb}
                    style=${H({animationDelay:`${(h*.37).toFixed(2)}s`})}></circle>`):d}
        <rect
          x="36"
          y="84"
          width="28"
          height="9"
          rx="4.5"
          fill=${i?na:x("mint")}
          stroke=${Et}
          stroke-width="2.5"
        ></rect>
        ${r?u`<g class="orbit">${this.puck(50,24,!1)}</g>`:this.puck(50,n?74:48,i)}
      </svg>
    </div>`}renderCommands(e){const i=Xf.filter(r=>r.cmd!=="locate"||e.locate);return m`<div class="commands" role="group" aria-label="Commands">
      ${i.map(r=>{const n=r.on(e);return m`<button
          class="brick-btn cmd ${r.cmd} ${n?"lit":r.fill}"
          aria-pressed=${n?"true":"false"}
          ?disabled=${e.disabled[r.cmd]}
          ${G({tap:()=>this.command(e,r.cmd)})}
        >
          <span class="glyph" aria-hidden="true">${r.glyph}</span>
          <span class="word">${r.word}</span>
        </button>`})}
    </div>`}renderBody(){const e=this.config,i=e.entity,r=this.model();let n=d;if(i){const a=this.stateObj(),c=this.resident(i,a),h=Jf(c,a,i);n=he(c,h.mood,{walk:h.walk,bubble:h.bubble})}const o=i?m`<span class="source link" ${G({tap:()=>De(this,i)})}
          >${e.source||i} ⋯</span
        >`:d,s=(r==null?void 0:r.status)??"offline";return m`${n}
      <div class="titled">
        <div class="title">
          <span class="title-text">${e.title??"Vacuum"}</span>
          ${o}
        </div>
        <div class="vac-main">
          ${this.renderTile(r)}
          <div class="vac-info">
            <div class="label">Status</div>
            <div class="status ${s}">${r?Wf(r):"No entity"}</div>
            ${r!=null&&r.charging?m`<div class="chg">${ia(r.charging)}</div>`:d}
          </div>
        </div>
        ${r?m`<div class="battery">
                  ${oi({pct:r.battery,level:Dt[r.batteryLevel],label:"Battery",valueText:Rf(r)})}
                </div>
                ${this.renderCommands(r)}`:d}
      </div>`}};Lr.cardType="boberopia-vacuum",Lr.styles=[q,ge,yt,de,pe,ue,oe,M`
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
        border: 3px solid ${Fe("outline")};
        border-radius: 12px;
        background: ${Fe("leaf")};
        box-shadow: 0 4px 0 ${Fe("outline")};
        box-sizing: border-box;
        overflow: hidden;
      }
      .tile.offline {
        background: ${Fe("beige")};
      }
      .tile.error {
        background: ${Fe("peach")};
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
        color: ${Fe("muted")};
      }
      .status {
        font-size: 24px;
        font-weight: 700;
        line-height: 1.15;
        overflow-wrap: anywhere;
      }
      .status.offline,
      .status.error {
        color: ${Fe("alert")};
        font-weight: 700;
      }
      .status.returning {
        color: ${Fe("skyDark")};
      }
      .status.docked,
      .status.cleaning {
        color: ${Fe("leafInk")};
      }
      .chg {
        font-size: 15px;
        font-weight: 600;
        color: ${Fe("muted")};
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
    `];let oa=Lr;P({type:oa.cardType,name:"Boberopia Vacuum",description:"A robot vacuum lapping its floor tile, a battery bar and command bricks, with Scuttlebot"},oa,O);function tb(t){return Array.isArray(t)?t.flatMap(e=>K(e)&&Array.isArray(e.peers)?e.peers.filter(K):[]):[]}function sa(t,e){let i=Number(e);Number.isFinite(i)||(i=0);let r=0;for(;Number(i.toFixed(r?1:0))>=1024&&r<4;)i/=1024,r++;return{power:r,text:N(t,i,r?1:0,{grouping:!1})}}function ib(t){return typeof t!="number"||!Number.isFinite(t)?null:t<60?{value:Math.round(Math.max(t,0)),unit:"second"}:t<3600?{value:Math.round(t/60),unit:"minute"}:t<86400?{value:Math.round(t/3600),unit:"hour"}:{value:Math.round(t/86400),unit:"day"}}function aa(t){return typeof t=="string"&&t!==""||typeof t=="number"?String(t):null}function rb(t,e){return{connected:!!e.connected,name:typeof e.name=="string"&&e.name!==""?e.name.replace(/^peer_/,""):null,ips:aa(e.allowed_ips),endpoint:e.endpoint!=="(none)"?aa(e.endpoint):null,handshake:ib(e.latest_handshake_age_seconds),rx:sa(t,e.transfer_rx),tx:sa(t,e.transfer_tx)}}function nb(t,e){const i=tb(t).map(r=>rb(e,r));return{peers:i,live:i.filter(r=>r.connected).length}}const la=class extends j{static getConfigForm(){return{schema:[$("title"),I("entity")],computeLabel:B,computeHelper:e=>e.name==="entity"?"Sensor with an `interfaces` attribute: a list of interfaces, each with `peers`.":void 0}}static getStubConfig(e){return{type:`custom:${this.cardType}`,entity:Kt(e,"sensor","interfaces")??"sensor.wireguard_peers"}}validateConfig(e){if(!e.entity)throw new Error("entity is required")}getCardSize(){return 3}getGridOptions(){return{columns:12,rows:"auto"}}peersModel(){return nb(ot(this.hass,this.config.entity,"interfaces"),this.hass)}};la.cardType="";let ob=la;const Ne=t=>C(x(t)),sb={0:"B",1:"K",2:"M",3:"G",4:"T"},ab={second:"s",minute:"m",hour:"h",day:"d"},zr=24,lb="WireGuard peers unavailable",ca=t=>`${t.text}${sb[t.power]}`,cb=t=>t?`${t.value}${ab[t.unit]}`:"Never",db=t=>t.connected?"happy":"asleep",pb=["Peer","Link","VPN IP","Endpoint","Handshake","RX / TX"],Sr=class Da extends ob{connectedCallback(){super.connectedCallback(),D()}head(e){return ie(this.hass,{entity:this.config.entity,cardType:Da.cardType,creature:W(this.config),mood:e,size:zr})}renderRow(e){const i=e.connected,r=e.name??"?",n=e.endpoint??"\u2014",o=e.ips??"\u2014",s=cb(e.handshake),a=`\u2193${ca(e.rx)}`,c=`\u2191${ca(e.tx)}`,h=m`<span class="c">${a}</span> <span class="a">${c}</span>`,f=`${o} \xB7 hs ${s} \xB7 ${a} ${c}`;return m`<div class="prow ${i?"live":"idle"}">
      ${this.head(db(e))}
      <span class="pname ell" title=${r}>${r}</span>
      <span class="pill ${i?"live":"idle"}">${i?"Live":"Idle"}</span>
      <span class="cell xs c ell" title=${o}>${o}</span>
      <span class="cell xs d ell" title=${n}>${n}</span>
      <span class="cell xs hs ${i?"live":"d"}">${s}</span>
      <span class="cell xs ell" title=${`${a} ${c}`}>${h}</span>
      <span class="sm-only d ell" title=${f}
        ><span class="c">${o}</span> · hs ${s} · ${h}</span
      >
    </div>`}renderBody(){var e,i;const r=this.config,{peers:n,live:o}=this.peersModel(),s=te((i=(e=this.hass)==null?void 0:e.states[r.entity])==null?void 0:i.state)==="offline";return m`<div class="titled">
      <div class="title">
        <span class="title-text">${r.title||"WireGuard peers"}</span>
        <span class="source verdict"
          ><span class="g">${o} live</span> / ${n.length} known</span
        >
      </div>
      <div class="peers">
        <div class="prow head"><span></span>${pb.map(a=>m`<span>${a}</span>`)}</div>
        ${n.length?Ee(n,(a,c)=>`${c}:${a.name??""}`,a=>this.renderRow(a)):m`<div class="empty">
                ${this.head(s?"offline":"asleep")}<span>${lb}</span>
              </div>`}
      </div>
    </div>`}};Sr.cardType="boberopia-wg-peers",Sr.styles=[q,re,qe,oe,M`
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
          ${zr}px minmax(0, 1.3fr) 64px 112px minmax(0, 1.4fr)
          84px minmax(0, 1fr);
        align-items: center;
        column-gap: 8px;
        min-width: 0;
        min-height: 36px;
        padding: 3px 4px;
        box-sizing: border-box;
      }
      .prow + .prow {
        border-top: 2px dashed ${Ne("beige")};
      }
      .prow.head {
        min-height: 0;
        padding-bottom: 4px;
        font-size: 11px;
        font-weight: 600;
        letter-spacing: 0.04em;
        color: ${Ne("muted")};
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
        color: ${Ne("muted")};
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
        border: 2px solid ${Ne("outline")};
        border-radius: 999px;
      }
      .pill.live {
        background: ${Ne("mint")};
        color: ${Ne("leafInk")};
      }
      .pill.idle {
        background: ${Ne("beige")};
        color: ${Ne("muted")};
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
        color: ${Ne("muted")};
        font-weight: 500;
      }
      /* Narrow: head, name and pill on the first line; the details below, muted. */
      @container (max-width: 599px) {
        .prow {
          grid-template-columns: ${zr}px minmax(0, 1fr) auto;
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
    `];let da=Sr;P({type:da.cardType,name:"Boberopia WireGuard Peers",description:"WireGuard peers in rows with a Wiffle head each: link, endpoint, handshake, traffic"},da,O);const pa=["control","fan","cover","vacuum","climate","select","number","camera","image","measure","binary","text"],ub=new Map(Object.entries({light:"control",switch:"control",input_boolean:"control",fan:"fan",cover:"cover",vacuum:"vacuum",climate:"climate",select:"select",input_select:"select",number:"number",input_number:"number",camera:"camera",image:"image",binary_sensor:"binary"}));function hb(t,e){const i=t.split(".")[0]??"";if(i==="sensor"){const r=e==null?void 0:e.attributes;return K(r)&&(r.unit_of_measurement!=null||r.state_class!=null)?"measure":"text"}return ub.get(i)}const Ke=t=>typeof t=="string"&&t!==""?t:void 0;function yi(t){return K(t)?t:{}}function mb(t,e){return(K(e.attributes)?Ke(e.attributes.friendly_name):void 0)??t.slice(t.indexOf(".")+1)}function fb(t,e){const i=yi(t.entities),r=yi(t.devices),n=yi(t.areas),o=yi(t.states),s=new Map,a=[];for(const[f,b]of Object.entries(o)){if(!K(b))continue;const w=hb(f,b);if(!w)continue;const g=i[f];let k;if(K(g)){if(g.hidden===!0||g.entity_category==="config"||g.entity_category==="diagnostic")continue;if(k=Ke(g.area_id),!k){const Q=Ke(g.device_id),T=Q?r[Q]:void 0;k=K(T)?Ke(T.area_id):void 0}}const E={entity_id:f,name:mb(f,b),kind:w},Z=K(b.attributes)?Ke(b.attributes.device_class):void 0;if(Z&&(E.device_class=Z),w==="climate"&&K(b.attributes)){const{min_temp:Q,max_temp:T}=b.attributes;typeof Q=="number"&&typeof T=="number"&&Object.assign(E,{min:Q,max:T})}const Y=k?n[k]:void 0;if(k&&K(Y)){const Q=s.get(k);Q?Q.push(E):s.set(k,[E])}else a.push(E)}const c=f=>f.sort((b,w)=>pa.indexOf(b.kind)-pa.indexOf(w.kind)||b.name.localeCompare(w.name)),h=[];for(const[f,b]of s){const w=n[f],g={id:f,name:Ke(w.name)??f,entities:c(b)},k=Ke(w.icon);k&&(g.icon=k),h.push(g)}return h.sort((f,b)=>f.name.localeCompare(b.name)),{areas:h,other:{id:"other",name:e,other:!0,entities:c(a)}}}const bb=new Set(["battery","carbon_monoxide","gas","moisture","problem","safety","smoke","tamper"]),gb=/^[a-z0-9_]+$/,Nr=4;function Or(t){return/\{\{|\{%|\{#/.test(t)?`{{ ${JSON.stringify(t)} }}`:t}const yb=(t,e)=>({type:`custom:${e}-panel`,title:t});function ua(t,e,i){const r={type:`custom:${i}-header`,prompt:t.prompt,command:e},n={...r,...t.headerExtras,...r};return{type:"grid",column_span:Nr,cards:[n]}}const wb=(t,e,i)=>({type:"grid",cards:[yb(t,i),...e]});function $b(t,e){const i={type:`custom:${e}-tile`,entity:t.entity_id,label:Or(t.name)};return t.device_class&&bb.has(t.device_class)&&(i.good_states=["off"],i.bad_states=["on"]),i}function xb(t){const e={entity:t.entity_id,label:t.name};return t.device_class==="timestamp"&&(e.format="ago"),e}const wi=t=>e=>({type:t,entity:e.entity_id});function kb(t,e,i,r){const n=(...f)=>t.filter(b=>f.includes(b.kind)),o=[],s=(f,b)=>{b.length>0&&o.push(wb(f,b,i))};s(r.sections.controls,n("control","select","number").map(f=>wi(`custom:${i}-${f.kind}`)(f))),s(r.sections.climate,n("climate").map(f=>({type:`custom:${i}-setpoint`,entity:f.entity_id,target_entity:f.entity_id,attribute:"current_temperature",target_attribute:"temperature",title:r.climateTitle(f.name),...e.unit?{unit:e.unit}:{},...f.min!==void 0&&f.max!==void 0?{min:f.min,max:f.max}:{}}))),s(r.sections.fansVacuums,[...n("fan").map(wi(`custom:${i}-fan`)),...n("vacuum").map(wi(`custom:${i}-vacuum`))]);const a=n("cover");s(r.sections.covers,a.length>0?[{type:`custom:${i}-covers`,rows:a.map(f=>({label:f.name,entity:f.entity_id}))}]:[]);const c=n("text");s(r.sections.sensors,[...n("measure").map(f=>({type:`custom:${i}-tile`,entity:f.entity_id,label:Or(f.name)})),...n("binary").map(f=>$b(f,i)),...c.length>0?[{type:`custom:${i}-kv`,rows:c.map(xb)}]:[]]);const h=n("image");return s(r.sections.cameras,[...n("camera").map(wi(`custom:${i}-camera`)),...h.length>0?[{type:`custom:${i}-gallery`,images:h.map(f=>({entity:f.entity_id,label:f.name}))}]:[]]),o}const ha=t=>t.other?"other":`area-${t.id}`;function ma(t,e,i,r){const n={title:t.name,path:ha(t),type:"sections",max_columns:Nr,sections:[ua(e,r.groupCommand(t.id),i),...kb(t.entities,e,i,r)]};return t.icon&&(n.icon=t.icon),n}function vb(t,e,i){const r=t.entities.length,n=i.entityCount(r),o=ha(t),s=!t.other&&gb.test(t.id)?i.areaSummary(`{{ area_entities('${t.id}') | select('match', '(light|switch|fan)\\\\.') | select('is_state', 'on') | list | count }}`,n):n;return{type:`custom:${e}-panel`,title:Or(t.name),body:s,tap_action:{action:"navigate",navigation_path:o}}}function Cb(t,e,i,r,n){const o=e.entities.length>0?[...t,e]:t,s=o.length>0?o.map(a=>vb(a,r,n)):[{type:`custom:${r}-panel`,title:n.noDevices.title,body:n.noDevices.body}];return{title:n.homeTitle,path:"home",type:"sections",max_columns:Nr,sections:[ua(i,n.homeCommand,r),{type:"grid",cards:s}]}}function Ab(t){const{type:e,cardPrefix:i,docsUrl:r,name:n,description:o,copy:s,headerExtras:a}=t,c=`ll-strategy-dashboard-${e}`;customElements.get(c)||customElements.define(c,class extends HTMLElement{static async generate(f,b){var w,g;const k=typeof f.prompt=="string"&&f.prompt!==""?f.prompt:s.prompt,E=(g=(w=b.config)==null?void 0:w.unit_system)==null?void 0:g.temperature,Z={prompt:k,...typeof E=="string"&&E!==""?{unit:E}:{},...a?{headerExtras:a}:{}},{areas:Y,other:Q}=fb(b,s.otherName),T=[Cb(Y,Q,Z,i,s),...Y.map(R=>ma(R,Z,i,s))];return Q.entities.length>0&&T.push(ma(Q,Z,i,s)),Promise.resolve({title:n,views:T})}});const h=window.customStrategies??(window.customStrategies=[]);h.some(f=>f.type===e)||h.push({type:e,strategyType:"dashboard",name:n,description:o,documentationURL:`${r}#strategy`})}const Mb={prompt:"Welcome home",homeTitle:"Home",otherName:"Other",homeCommand:"Everything at a glance",groupCommand:t=>t==="other"?"Odds and ends":Pe(t),sections:{controls:"Switches and lights",climate:"Climate",fansVacuums:"Fans and vacuums",covers:"Shutters",sensors:"Sensors",cameras:"Cameras"},climateTitle:t=>t,entityCount:t=>`${t} ${t===1?"thing":"things"}`,areaSummary:(t,e)=>`${t} awake \xB7 ${e}`,noDevices:{title:"Nothing here yet",body:"Add some devices or areas in Home Assistant, then reload this dashboard."}};Ab({type:"boberopia",cardPrefix:"boberopia",docsUrl:O,name:"Boberopia",description:"A cozy dashboard built from your areas and devices",copy:Mb,headerExtras:{sweep:!0}}),D(),console.info("BOBEROPIA-CARDS 1.0.0");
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
