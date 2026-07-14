import './polyfills.server.mjs';
import{b as nt,d as it,e as rt,f as Ra,g as Na,h as La,i as Ba,j as za,k as Ya,l as Ha,m as ja,n as qa,o as Wa,p as $a,q as Ka,r as Ga,s as Ua,t as Qa,u as Za,v as ot}from"./chunk-FH77QSIW.mjs";import{a as Aa}from"./chunk-UDZUVRTX.mjs";import{b as Va,c as Ta}from"./chunk-X3RZKW3A.mjs";import{a as et,b as Oa}from"./chunk-SRVSL5OR.mjs";import{g as Fa,i as se,j as Xa,k as Ja}from"./chunk-YU473YMH.mjs";import{$a as ve,$b as De,$d as Sa,C as ft,Cc as sa,D as bt,Db as aa,Dc as da,Dd as wa,E as R,Ec as We,F as X,Fa as Zt,Fb as je,Fc as la,Fd as Ma,G as Kt,Ga as M,Gc as ce,H as p,Ha as O,Ia as A,Ja as Xt,Jc as $e,Jd as xt,Ka as fe,Kc as ca,Kd as xa,L as v,La as be,M as y,Ma as m,Mb as q,Mc as Ke,N as I,Na as o,Nc as ma,O as Ee,Oa as s,Oc as Ge,P as Gt,Pa as f,Pc as pa,Qa as $,Qc as ua,R as C,Ra as K,Rc as ha,S as vt,Sa as Dt,Sb as V,Sc as Mt,Ta as J,Tb as le,Tc as ga,U as x,Ua as ee,Wa as k,Wd as ka,Xa as ie,Xc as _a,Ya as h,Yd as Ze,Za as Jt,Zb as na,Zc as fa,_a as u,_b as oe,a as Ae,ab as ye,ad as ba,ba as ne,bb as ea,bc as qe,bd as va,be as Xe,c as Z,cb as te,cc as ia,cd as me,ce as ue,da as de,db as L,dc as ra,dd as Ue,e as $t,ea as _e,eb as B,ec as oa,ee as he,fb as ze,fc as Pe,gb as z,ge as Je,hb as S,he as Ea,i as Ne,ib as Ce,ja as Be,jb as l,je as tt,ka as Ut,kb as g,la as d,lb as _,ld as ya,mb as ae,nd as Ca,oa as yt,od as Da,oe as Ia,pa as P,pb as Y,pe as Pa,q as _t,qa as F,qb as H,ra as G,rb as j,rd as pe,sa as Qt,tb as wt,ub as Ye,ud as Qe,ue as at,va as w,wa as N,wb as ta,x as Le,xa as Ct,xb as re,yb as Ie,yd as we,za as b,zb as He}from"./chunk-OV2W53VT.mjs";import{a as Q,b as Re}from"./chunk-KYQQYI4M.mjs";function yn(n,r){if(n&1&&(o(0,"mat-option",17),l(1),s()),n&2){let e=r.$implicit;m("value",e),d(),_(" ",e," ")}}function Cn(n,r){if(n&1){let e=k();o(0,"mat-form-field",14)(1,"mat-select",16,0),h("selectionChange",function(a){v(e);let i=u(2);return y(i._changePageSize(a.value))}),fe(3,yn,2,2,"mat-option",17,Xt),s(),o(5,"div",18),h("click",function(){v(e);let a=ze(2);return y(a.open())}),s()()}if(n&2){let e=u(2);m("appearance",e._formFieldAppearance)("color",e.color),d(),m("value",e.pageSize)("disabled",e.disabled),Zt("aria-labelledby",e._pageSizeLabelId),m("panelClass",e.selectConfig.panelClass||"")("disableOptionCentering",e.selectConfig.disableOptionCentering),d(2),be(e._displayedPageSizeOptions)}}function Dn(n,r){if(n&1&&(o(0,"div",15),l(1),s()),n&2){let e=u(2);d(),g(e.pageSize)}}function wn(n,r){if(n&1&&(o(0,"div",3)(1,"div",13),l(2),s(),O(3,Cn,6,7,"mat-form-field",14),O(4,Dn,2,1,"div",15),s()),n&2){let e=u();d(),M("id",e._pageSizeLabelId),d(),_(" ",e._intl.itemsPerPageLabel," "),d(),A(e._displayedPageSizeOptions.length>1?3:-1),d(),A(e._displayedPageSizeOptions.length<=1?4:-1)}}function Mn(n,r){if(n&1){let e=k();o(0,"button",19),h("click",function(){v(e);let a=u();return y(a._buttonClicked(0,a._previousButtonsDisabled()))}),I(),o(1,"svg",8),f(2,"path",20),s()()}if(n&2){let e=u();m("matTooltip",e._intl.firstPageLabel)("matTooltipDisabled",e._previousButtonsDisabled())("disabled",e._previousButtonsDisabled())("tabindex",e._previousButtonsDisabled()?-1:null),M("aria-label",e._intl.firstPageLabel)}}function xn(n,r){if(n&1){let e=k();o(0,"button",21),h("click",function(){v(e);let a=u();return y(a._buttonClicked(a.getNumberOfPages()-1,a._nextButtonsDisabled()))}),I(),o(1,"svg",8),f(2,"path",22),s()()}if(n&2){let e=u();m("matTooltip",e._intl.lastPageLabel)("matTooltipDisabled",e._nextButtonsDisabled())("disabled",e._nextButtonsDisabled())("tabindex",e._nextButtonsDisabled()?-1:null),M("aria-label",e._intl.lastPageLabel)}}var kn=(()=>{class n{changes=new Z;itemsPerPageLabel="Items per page:";nextPageLabel="Next page";previousPageLabel="Previous page";firstPageLabel="First page";lastPageLabel="Last page";getRangeLabel=(e,t,a)=>{if(a==0||t==0)return`0 of ${a}`;a=Math.max(a,0);let i=e*t,c=i<a?Math.min(i+t,a):i+t;return`${i+1} \u2013 ${c} of ${a}`};static \u0275fac=function(t){return new(t||n)};static \u0275prov=de({token:n,factory:n.\u0275fac})}return n})(),Sn=50;var On=new X("MAT_PAGINATOR_DEFAULT_OPTIONS"),An=(()=>{class n{_intl=p(kn);_changeDetectorRef=p(q);_formFieldAppearance;_pageSizeLabelId=p(pe).getId("mat-paginator-page-size-label-");_intlChanges;_isInitialized=!1;_initializedStream=new $t(1);color;get pageIndex(){return this._pageIndex}set pageIndex(e){this._pageIndex=Math.max(e||0,0),this._changeDetectorRef.markForCheck()}_pageIndex=0;get length(){return this._length}set length(e){this._length=e||0,this._changeDetectorRef.markForCheck()}_length=0;get pageSize(){return this._pageSize}set pageSize(e){this._pageSize=Math.max(e||0,0),this._updateDisplayedPageSizeOptions()}_pageSize;get pageSizeOptions(){return this._pageSizeOptions}set pageSizeOptions(e){this._pageSizeOptions=(e||[]).map(t=>le(t,0)),this._updateDisplayedPageSizeOptions()}_pageSizeOptions=[];hidePageSize=!1;showFirstLastButtons=!1;selectConfig={};disabled=!1;page=new C;_displayedPageSizeOptions;initialized=this._initializedStream;constructor(){let e=this._intl,t=p(On,{optional:!0});if(this._intlChanges=e.changes.subscribe(()=>this._changeDetectorRef.markForCheck()),t){let{pageSize:a,pageSizeOptions:i,hidePageSize:c,showFirstLastButtons:D}=t;a!=null&&(this._pageSize=a),i!=null&&(this._pageSizeOptions=i),c!=null&&(this.hidePageSize=c),D!=null&&(this.showFirstLastButtons=D)}this._formFieldAppearance=t?.formFieldAppearance||"outline"}ngOnInit(){this._isInitialized=!0,this._updateDisplayedPageSizeOptions(),this._initializedStream.next()}ngOnDestroy(){this._initializedStream.complete(),this._intlChanges.unsubscribe()}nextPage(){this.hasNextPage()&&this._navigate(this.pageIndex+1)}previousPage(){this.hasPreviousPage()&&this._navigate(this.pageIndex-1)}firstPage(){this.hasPreviousPage()&&this._navigate(0)}lastPage(){this.hasNextPage()&&this._navigate(this.getNumberOfPages()-1)}hasPreviousPage(){return this.pageIndex>=1&&this.pageSize!=0}hasNextPage(){let e=this.getNumberOfPages()-1;return this.pageIndex<e&&this.pageSize!=0}getNumberOfPages(){return this.pageSize?Math.ceil(this.length/this.pageSize):0}_changePageSize(e){let t=this.pageIndex*this.pageSize,a=this.pageIndex;this.pageIndex=Math.floor(t/e)||0,this.pageSize=e,this._emitPageEvent(a)}_nextButtonsDisabled(){return this.disabled||!this.hasNextPage()}_previousButtonsDisabled(){return this.disabled||!this.hasPreviousPage()}_updateDisplayedPageSizeOptions(){this._isInitialized&&(this.pageSize||(this._pageSize=this.pageSizeOptions.length!=0?this.pageSizeOptions[0]:Sn),this._displayedPageSizeOptions=this.pageSizeOptions.slice(),this._displayedPageSizeOptions.indexOf(this.pageSize)===-1&&this._displayedPageSizeOptions.push(this.pageSize),this._displayedPageSizeOptions.sort((e,t)=>e-t),this._changeDetectorRef.markForCheck())}_emitPageEvent(e){this.page.emit({previousPageIndex:e,pageIndex:this.pageIndex,pageSize:this.pageSize,length:this.length})}_navigate(e){let t=this.pageIndex;e!==t&&(this.pageIndex=e,this._emitPageEvent(t))}_buttonClicked(e,t){t||this._navigate(e)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["mat-paginator"]],hostAttrs:["role","group",1,"mat-mdc-paginator"],inputs:{color:"color",pageIndex:[2,"pageIndex","pageIndex",le],length:[2,"length","length",le],pageSize:[2,"pageSize","pageSize",le],pageSizeOptions:"pageSizeOptions",hidePageSize:[2,"hidePageSize","hidePageSize",V],showFirstLastButtons:[2,"showFirstLastButtons","showFirstLastButtons",V],selectConfig:"selectConfig",disabled:[2,"disabled","disabled",V]},outputs:{page:"page"},exportAs:["matPaginator"],decls:14,vars:14,consts:[["selectRef",""],[1,"mat-mdc-paginator-outer-container"],[1,"mat-mdc-paginator-container"],[1,"mat-mdc-paginator-page-size"],[1,"mat-mdc-paginator-range-actions"],["aria-atomic","true","aria-live","polite","role","status",1,"mat-mdc-paginator-range-label"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-first",3,"matTooltip","matTooltipDisabled","disabled","tabindex"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-previous",3,"click","matTooltip","matTooltipDisabled","disabled","tabindex"],["viewBox","0 0 24 24","focusable","false","aria-hidden","true",1,"mat-mdc-paginator-icon"],["d","M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-next",3,"click","matTooltip","matTooltipDisabled","disabled","tabindex"],["d","M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-last",3,"matTooltip","matTooltipDisabled","disabled","tabindex"],["aria-hidden","true",1,"mat-mdc-paginator-page-size-label"],[1,"mat-mdc-paginator-page-size-select",3,"appearance","color"],[1,"mat-mdc-paginator-page-size-value"],["hideSingleSelectionIndicator","",3,"selectionChange","value","disabled","aria-labelledby","panelClass","disableOptionCentering"],[3,"value"],[1,"mat-mdc-paginator-touch-target",3,"click"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-first",3,"click","matTooltip","matTooltipDisabled","disabled","tabindex"],["d","M18.41 16.59L13.82 12l4.59-4.59L17 6l-6 6 6 6zM6 6h2v12H6z"],["matIconButton","","type","button","matTooltipPosition","above","disabledInteractive","",1,"mat-mdc-paginator-navigation-last",3,"click","matTooltip","matTooltipDisabled","disabled","tabindex"],["d","M5.59 7.41L10.18 12l-4.59 4.59L7 18l6-6-6-6zM16 6h2v12h-2z"]],template:function(t,a){t&1&&(o(0,"div",1)(1,"div",2),O(2,wn,5,4,"div",3),o(3,"div",4)(4,"div",5),l(5),s(),O(6,Mn,3,5,"button",6),o(7,"button",7),h("click",function(){return a._buttonClicked(a.pageIndex-1,a._previousButtonsDisabled())}),I(),o(8,"svg",8),f(9,"path",9),s()(),Ee(),o(10,"button",10),h("click",function(){return a._buttonClicked(a.pageIndex+1,a._nextButtonsDisabled())}),I(),o(11,"svg",8),f(12,"path",11),s()(),O(13,xn,3,5,"button",12),s()()()),t&2&&(d(2),A(a.hidePageSize?-1:2),d(3),_(" ",a._intl.getRangeLabel(a.pageIndex,a.pageSize,a.length)," "),d(),A(a.showFirstLastButtons?6:-1),d(),m("matTooltip",a._intl.previousPageLabel)("matTooltipDisabled",a._previousButtonsDisabled())("disabled",a._previousButtonsDisabled())("tabindex",a._previousButtonsDisabled()?-1:null),M("aria-label",a._intl.previousPageLabel),d(3),m("matTooltip",a._intl.nextPageLabel)("matTooltipDisabled",a._nextButtonsDisabled())("disabled",a._nextButtonsDisabled())("tabindex",a._nextButtonsDisabled()?-1:null),M("aria-label",a._intl.nextPageLabel),d(3),A(a.showFirstLastButtons?13:-1))},dependencies:[at,it,nt,ue,se],styles:[`.mat-mdc-paginator {
  display: block;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  color: var(--mat-paginator-container-text-color, var(--mat-sys-on-surface));
  background-color: var(--mat-paginator-container-background-color, var(--mat-sys-surface));
  font-family: var(--mat-paginator-container-text-font, var(--mat-sys-body-small-font));
  line-height: var(--mat-paginator-container-text-line-height, var(--mat-sys-body-small-line-height));
  font-size: var(--mat-paginator-container-text-size, var(--mat-sys-body-small-size));
  font-weight: var(--mat-paginator-container-text-weight, var(--mat-sys-body-small-weight));
  letter-spacing: var(--mat-paginator-container-text-tracking, var(--mat-sys-body-small-tracking));
  --mat-form-field-container-height: var(--mat-paginator-form-field-container-height, 40px);
  --mat-form-field-container-vertical-padding: var(--mat-paginator-form-field-container-vertical-padding, 8px);
}
.mat-mdc-paginator .mat-mdc-select-value {
  font-size: var(--mat-paginator-select-trigger-text-size, var(--mat-sys-body-small-size));
}
.mat-mdc-paginator .mat-mdc-form-field-subscript-wrapper {
  display: none;
}
.mat-mdc-paginator .mat-mdc-select {
  line-height: 1.5;
}

.mat-mdc-paginator-outer-container {
  display: flex;
}

.mat-mdc-paginator-container {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  padding: 0 8px;
  flex-wrap: wrap;
  width: 100%;
  min-height: var(--mat-paginator-container-size, 56px);
}

.mat-mdc-paginator-page-size {
  display: flex;
  align-items: baseline;
  margin-right: 8px;
}
[dir=rtl] .mat-mdc-paginator-page-size {
  margin-right: 0;
  margin-left: 8px;
}

.mat-mdc-paginator-page-size-label {
  margin: 0 4px;
}

.mat-mdc-paginator-page-size-select {
  margin: 0 4px;
  width: var(--mat-paginator-page-size-select-width, 84px);
}

.mat-mdc-paginator-range-label {
  margin: 0 32px 0 24px;
}

.mat-mdc-paginator-range-actions {
  display: flex;
  align-items: center;
}

.mat-mdc-paginator-icon {
  display: inline-block;
  width: 28px;
  fill: var(--mat-paginator-enabled-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon {
  fill: var(--mat-paginator-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
[dir=rtl] .mat-mdc-paginator-icon {
  transform: rotate(180deg);
}

@media (forced-colors: active) {
  .mat-mdc-icon-button[aria-disabled] .mat-mdc-paginator-icon,
  .mat-mdc-paginator-icon {
    fill: currentColor;
  }
  .mat-mdc-paginator-range-actions .mat-mdc-icon-button {
    outline: solid 1px;
  }
  .mat-mdc-paginator-range-actions .mat-mdc-icon-button[aria-disabled] {
    color: GrayText;
  }
}
.mat-mdc-paginator-touch-target {
  display: var(--mat-paginator-touch-target-display, block);
  position: absolute;
  top: 50%;
  left: 50%;
  width: var(--mat-paginator-page-size-select-width, 84px);
  height: var(--mat-paginator-page-size-select-touch-target-height, 48px);
  background-color: transparent;
  transform: translate(-50%, -50%);
  cursor: pointer;
}
`],encapsulation:2})}return n})(),en=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=N({type:n});static \u0275inj=R({imports:[Je,rt,Xa,An]})}return n})();var tn=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=N({type:n});static \u0275inj=R({imports:[we]})}return n})();var En=["switch"],In=["*"];function Pn(n,r){n&1&&(o(0,"span",11),I(),o(1,"svg",13),f(2,"path",14),s(),o(3,"svg",15),f(4,"path",16),s()())}var Fn=new X("mat-slide-toggle-default-options",{providedIn:"root",factory:()=>({disableToggleValue:!1,hideIcon:!1,disabledInteractive:!1})}),st=class{source;checked;constructor(r,e){this.source=r,this.checked=e}},kt=(()=>{class n{_elementRef=p(_e);_focusMonitor=p(ba);_changeDetectorRef=p(q);defaults=p(Fn);_onChange=e=>{};_onTouched=()=>{};_validatorOnChange=()=>{};_uniqueId;_checked=!1;_createChangeEvent(e){return new st(this,e)}_labelId;get buttonId(){return`${this.id||this._uniqueId}-button`}_switchElement;focus(){this._switchElement.nativeElement.focus()}_noopAnimations=Ze();_focused=!1;name=null;id;labelPosition="after";ariaLabel=null;ariaLabelledby=null;ariaDescribedby;required=!1;color;disabled=!1;disableRipple=!1;tabIndex=0;get checked(){return this._checked}set checked(e){this._checked=e,this._changeDetectorRef.markForCheck()}hideIcon;disabledInteractive;change=new C;toggleChange=new C;get inputId(){return`${this.id||this._uniqueId}-input`}constructor(){p(me).load(Xe);let e=p(new je("tabindex"),{optional:!0}),t=this.defaults;this.tabIndex=e==null?0:parseInt(e)||0,this.color=t.color||"accent",this.id=this._uniqueId=p(pe).getId("mat-mdc-slide-toggle-"),this.hideIcon=t.hideIcon??!1,this.disabledInteractive=t.disabledInteractive??!1,this._labelId=this._uniqueId+"-label"}ngAfterContentInit(){this._focusMonitor.monitor(this._elementRef,!0).subscribe(e=>{e==="keyboard"||e==="program"?(this._focused=!0,this._changeDetectorRef.markForCheck()):e||Promise.resolve().then(()=>{this._focused=!1,this._onTouched(),this._changeDetectorRef.markForCheck()})})}ngOnChanges(e){e.required&&this._validatorOnChange()}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef)}writeValue(e){this.checked=!!e}registerOnChange(e){this._onChange=e}registerOnTouched(e){this._onTouched=e}validate(e){return this.required&&e.value!==!0?{required:!0}:null}registerOnValidatorChange(e){this._validatorOnChange=e}setDisabledState(e){this.disabled=e,this._changeDetectorRef.markForCheck()}toggle(){this.checked=!this.checked,this._onChange(this.checked)}_emitChangeEvent(){this._onChange(this.checked),this.change.emit(this._createChangeEvent(this.checked))}_handleClick(){this.disabled||(this.toggleChange.emit(),this.defaults.disableToggleValue||(this.checked=!this.checked,this._onChange(this.checked),this.change.emit(new st(this,this.checked))))}_getAriaLabelledBy(){return this.ariaLabelledby?this.ariaLabelledby:this.ariaLabel?null:this._labelId}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["mat-slide-toggle"]],viewQuery:function(t,a){if(t&1&&te(En,5),t&2){let i;L(i=B())&&(a._switchElement=i.first)}},hostAttrs:[1,"mat-mdc-slide-toggle"],hostVars:13,hostBindings:function(t,a){t&2&&(ie("id",a.id),M("tabindex",null)("aria-label",null)("name",null)("aria-labelledby",null),Ce(a.color?"mat-"+a.color:""),S("mat-mdc-slide-toggle-focused",a._focused)("mat-mdc-slide-toggle-checked",a.checked)("_mat-animation-noopable",a._noopAnimations))},inputs:{name:"name",id:"id",labelPosition:"labelPosition",ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],required:[2,"required","required",V],color:"color",disabled:[2,"disabled","disabled",V],disableRipple:[2,"disableRipple","disableRipple",V],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:le(e)],checked:[2,"checked","checked",V],hideIcon:[2,"hideIcon","hideIcon",V],disabledInteractive:[2,"disabledInteractive","disabledInteractive",V]},outputs:{change:"change",toggleChange:"toggleChange"},exportAs:["matSlideToggle"],features:[Ye([{provide:da,useExisting:ft(()=>n),multi:!0},{provide:la,useExisting:n,multi:!0}]),ne],ngContentSelectors:In,decls:14,vars:27,consts:[["switch",""],["mat-internal-form-field","",3,"labelPosition"],["role","switch","type","button",1,"mdc-switch",3,"click","tabIndex","disabled"],[1,"mat-mdc-slide-toggle-touch-target"],[1,"mdc-switch__track"],[1,"mdc-switch__handle-track"],[1,"mdc-switch__handle"],[1,"mdc-switch__shadow"],[1,"mdc-elevation-overlay"],[1,"mdc-switch__ripple"],["mat-ripple","",1,"mat-mdc-slide-toggle-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-switch__icons"],[1,"mdc-label",3,"click","for"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--on"],["d","M19.69,5.23L8.96,15.96l-4.23-4.23L2.96,13.5l6,6L21.46,7L19.69,5.23z"],["viewBox","0 0 24 24","aria-hidden","true",1,"mdc-switch__icon","mdc-switch__icon--off"],["d","M20 13H4v-2h16v2z"]],template:function(t,a){if(t&1&&(ve(),o(0,"div",1)(1,"button",2,0),h("click",function(){return a._handleClick()}),f(3,"div",3)(4,"span",4),o(5,"span",5)(6,"span",6)(7,"span",7),f(8,"span",8),s(),o(9,"span",9),f(10,"span",10),s(),O(11,Pn,5,0,"span",11),s()()(),o(12,"label",12),h("click",function(c){return c.stopPropagation()}),ye(13),s()()),t&2){let i=ze(2);m("labelPosition",a.labelPosition),d(),S("mdc-switch--selected",a.checked)("mdc-switch--unselected",!a.checked)("mdc-switch--checked",a.checked)("mdc-switch--disabled",a.disabled)("mat-mdc-slide-toggle-disabled-interactive",a.disabledInteractive),m("tabIndex",a.disabled&&!a.disabledInteractive?-1:a.tabIndex)("disabled",a.disabled&&!a.disabledInteractive),M("id",a.buttonId)("name",a.name)("aria-label",a.ariaLabel)("aria-labelledby",a._getAriaLabelledBy())("aria-describedby",a.ariaDescribedby)("aria-required",a.required||null)("aria-checked",a.checked)("aria-disabled",a.disabled&&a.disabledInteractive?"true":null),d(9),m("matRippleTrigger",i)("matRippleDisabled",a.disableRipple||a.disabled)("matRippleCentered",!0),d(),A(a.hideIcon?-1:11),d(),m("for",a.buttonId),M("id",a._labelId)}},dependencies:[Sa,Ra],styles:[`.mdc-switch {
  align-items: center;
  background: none;
  border: none;
  cursor: pointer;
  display: inline-flex;
  flex-shrink: 0;
  margin: 0;
  outline: none;
  overflow: visible;
  padding: 0;
  position: relative;
  width: var(--mat-slide-toggle-track-width, 52px);
}
.mdc-switch.mdc-switch--disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-switch.mat-mdc-slide-toggle-disabled-interactive {
  pointer-events: auto;
}

.mdc-switch__track {
  overflow: hidden;
  position: relative;
  width: 100%;
  height: var(--mat-slide-toggle-track-height, 32px);
  border-radius: var(--mat-slide-toggle-track-shape, var(--mat-sys-corner-full));
}
.mdc-switch--disabled.mdc-switch .mdc-switch__track {
  opacity: var(--mat-slide-toggle-disabled-track-opacity, 0.12);
}
.mdc-switch__track::before, .mdc-switch__track::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  width: 100%;
  border-width: var(--mat-slide-toggle-track-outline-width, 2px);
  border-color: var(--mat-slide-toggle-track-outline-color, var(--mat-sys-outline));
}
.mdc-switch--selected .mdc-switch__track::before, .mdc-switch--selected .mdc-switch__track::after {
  border-width: var(--mat-slide-toggle-selected-track-outline-width, 2px);
  border-color: var(--mat-slide-toggle-selected-track-outline-color, transparent);
}
.mdc-switch--disabled .mdc-switch__track::before, .mdc-switch--disabled .mdc-switch__track::after {
  border-width: var(--mat-slide-toggle-disabled-unselected-track-outline-width, 2px);
  border-color: var(--mat-slide-toggle-disabled-unselected-track-outline-color, var(--mat-sys-on-surface));
}
@media (forced-colors: active) {
  .mdc-switch__track {
    border-color: currentColor;
  }
}
.mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: translateX(0);
  background: var(--mat-slide-toggle-unselected-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__track::before {
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.6, 1);
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch--selected .mdc-switch__track::before {
  transform: translateX(-100%);
}
.mdc-switch--selected .mdc-switch__track::before {
  opacity: var(--mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::before {
  opacity: var(--mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::before {
  background: var(--mat-slide-toggle-unselected-hover-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::before {
  background: var(--mat-slide-toggle-unselected-focus-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch:enabled:active .mdc-switch__track::before {
  background: var(--mat-slide-toggle-unselected-pressed-track-color, var(--mat-sys-surface-variant));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::before, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::before, .mdc-switch.mdc-switch--disabled .mdc-switch__track::before {
  background: var(--mat-slide-toggle-disabled-unselected-track-color, var(--mat-sys-surface-variant));
}
.mdc-switch__track::after {
  transform: translateX(-100%);
  background: var(--mat-slide-toggle-selected-track-color, var(--mat-sys-primary));
}
[dir=rtl] .mdc-switch__track::after {
  transform: translateX(100%);
}
.mdc-switch--selected .mdc-switch__track::after {
  transform: translateX(0);
}
.mdc-switch--selected .mdc-switch__track::after {
  opacity: var(--mat-slide-toggle-visible-track-opacity, 1);
  transition: var(--mat-slide-toggle-visible-track-transition, opacity 75ms);
}
.mdc-switch--unselected .mdc-switch__track::after {
  opacity: var(--mat-slide-toggle-hidden-track-opacity, 0);
  transition: var(--mat-slide-toggle-hidden-track-transition, opacity 75ms);
}
.mdc-switch:enabled:hover:not(:focus):not(:active) .mdc-switch__track::after {
  background: var(--mat-slide-toggle-selected-hover-track-color, var(--mat-sys-primary));
}
.mdc-switch:enabled:focus:not(:active) .mdc-switch__track::after {
  background: var(--mat-slide-toggle-selected-focus-track-color, var(--mat-sys-primary));
}
.mdc-switch:enabled:active .mdc-switch__track::after {
  background: var(--mat-slide-toggle-selected-pressed-track-color, var(--mat-sys-primary));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__track::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__track::after, .mdc-switch.mdc-switch--disabled .mdc-switch__track::after {
  background: var(--mat-slide-toggle-disabled-selected-track-color, var(--mat-sys-on-surface));
}

.mdc-switch__handle-track {
  height: 100%;
  pointer-events: none;
  position: absolute;
  top: 0;
  transition: transform 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  left: 0;
  right: auto;
  transform: translateX(0);
  width: calc(100% - var(--mat-slide-toggle-handle-width));
}
[dir=rtl] .mdc-switch__handle-track {
  left: auto;
  right: 0;
}
.mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(100%);
}
[dir=rtl] .mdc-switch--selected .mdc-switch__handle-track {
  transform: translateX(-100%);
}

.mdc-switch__handle {
  display: flex;
  pointer-events: auto;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  left: 0;
  right: auto;
  transition: width 75ms cubic-bezier(0.4, 0, 0.2, 1), height 75ms cubic-bezier(0.4, 0, 0.2, 1), margin 75ms cubic-bezier(0.4, 0, 0.2, 1);
  width: var(--mat-slide-toggle-handle-width);
  height: var(--mat-slide-toggle-handle-height);
  border-radius: var(--mat-slide-toggle-handle-shape, var(--mat-sys-corner-full));
}
[dir=rtl] .mdc-switch__handle {
  left: auto;
  right: 0;
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle {
  width: var(--mat-slide-toggle-unselected-handle-size, 16px);
  height: var(--mat-slide-toggle-unselected-handle-size, 16px);
  margin: var(--mat-slide-toggle-unselected-handle-horizontal-margin, 0 8px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--mat-slide-toggle-unselected-with-icon-handle-horizontal-margin, 0 4px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle {
  width: var(--mat-slide-toggle-selected-handle-size, 24px);
  height: var(--mat-slide-toggle-selected-handle-size, 24px);
  margin: var(--mat-slide-toggle-selected-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch--selected .mdc-switch__handle:has(.mdc-switch__icons) {
  margin: var(--mat-slide-toggle-selected-with-icon-handle-horizontal-margin, 0 24px);
}
.mat-mdc-slide-toggle .mdc-switch__handle:has(.mdc-switch__icons) {
  width: var(--mat-slide-toggle-with-icon-handle-size, 24px);
  height: var(--mat-slide-toggle-with-icon-handle-size, 24px);
}
.mat-mdc-slide-toggle .mdc-switch:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  width: var(--mat-slide-toggle-pressed-handle-size, 28px);
  height: var(--mat-slide-toggle-pressed-handle-size, 28px);
}
.mat-mdc-slide-toggle .mdc-switch--selected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--mat-slide-toggle-selected-pressed-handle-horizontal-margin, 0 22px);
}
.mat-mdc-slide-toggle .mdc-switch--unselected:active:not(.mdc-switch--disabled) .mdc-switch__handle {
  margin: var(--mat-slide-toggle-unselected-pressed-handle-horizontal-margin, 0 2px);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__handle::after {
  opacity: var(--mat-slide-toggle-disabled-selected-handle-opacity, 1);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__handle::after {
  opacity: var(--mat-slide-toggle-disabled-unselected-handle-opacity, 0.38);
}
.mdc-switch__handle::before, .mdc-switch__handle::after {
  border: 1px solid transparent;
  border-radius: inherit;
  box-sizing: border-box;
  content: "";
  width: 100%;
  height: 100%;
  left: 0;
  position: absolute;
  top: 0;
  transition: background-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1), border-color 75ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  z-index: -1;
}
@media (forced-colors: active) {
  .mdc-switch__handle::before, .mdc-switch__handle::after {
    border-color: currentColor;
  }
}
.mdc-switch--selected:enabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-handle-color, var(--mat-sys-on-primary));
}
.mdc-switch--selected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-hover-handle-color, var(--mat-sys-primary-container));
}
.mdc-switch--selected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-focus-handle-color, var(--mat-sys-primary-container));
}
.mdc-switch--selected:enabled:active .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-selected-pressed-handle-color, var(--mat-sys-primary-container));
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:hover:not(:focus):not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:focus:not(:active) .mdc-switch__handle::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled.mdc-switch--selected:active .mdc-switch__handle::after, .mdc-switch--selected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-disabled-selected-handle-color, var(--mat-sys-surface));
}
.mdc-switch--unselected:enabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-handle-color, var(--mat-sys-outline));
}
.mdc-switch--unselected:enabled:hover:not(:focus):not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-hover-handle-color, var(--mat-sys-on-surface-variant));
}
.mdc-switch--unselected:enabled:focus:not(:active) .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-focus-handle-color, var(--mat-sys-on-surface-variant));
}
.mdc-switch--unselected:enabled:active .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-unselected-pressed-handle-color, var(--mat-sys-on-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__handle::after {
  background: var(--mat-slide-toggle-disabled-unselected-handle-color, var(--mat-sys-on-surface));
}
.mdc-switch__handle::before {
  background: var(--mat-slide-toggle-handle-surface-color);
}

.mdc-switch__shadow {
  border-radius: inherit;
  bottom: 0;
  left: 0;
  position: absolute;
  right: 0;
  top: 0;
}
.mdc-switch:enabled .mdc-switch__shadow {
  box-shadow: var(--mat-slide-toggle-handle-elevation-shadow);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:hover:not(:focus):not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:focus:not(:active) .mdc-switch__shadow, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:active .mdc-switch__shadow, .mdc-switch.mdc-switch--disabled .mdc-switch__shadow {
  box-shadow: var(--mat-slide-toggle-disabled-handle-elevation-shadow);
}

.mdc-switch__ripple {
  left: 50%;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: -1;
  width: var(--mat-slide-toggle-state-layer-size, 40px);
  height: var(--mat-slide-toggle-state-layer-size, 40px);
}
.mdc-switch__ripple::after {
  content: "";
  opacity: 0;
}
.mdc-switch--disabled .mdc-switch__ripple::after {
  display: none;
}
.mat-mdc-slide-toggle-disabled-interactive .mdc-switch__ripple::after {
  display: block;
}
.mdc-switch:hover .mdc-switch__ripple::after {
  transition: 75ms opacity cubic-bezier(0, 0, 0.2, 1);
}
.mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:focus .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:active .mdc-switch__ripple::after, .mat-mdc-slide-toggle-disabled-interactive.mdc-switch--disabled:enabled:hover:not(:focus) .mdc-switch__ripple::after, .mdc-switch--unselected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-slide-toggle-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mdc-switch--unselected:enabled:focus .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-slide-toggle-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mdc-switch--unselected:enabled:active .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-unselected-pressed-state-layer-color, var(--mat-sys-on-surface));
  opacity: var(--mat-slide-toggle-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}
.mdc-switch--selected:enabled:hover:not(:focus) .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-selected-hover-state-layer-color, var(--mat-sys-primary));
  opacity: var(--mat-slide-toggle-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mdc-switch--selected:enabled:focus .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-selected-focus-state-layer-color, var(--mat-sys-primary));
  opacity: var(--mat-slide-toggle-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mdc-switch--selected:enabled:active .mdc-switch__ripple::after {
  background: var(--mat-slide-toggle-selected-pressed-state-layer-color, var(--mat-sys-primary));
  opacity: var(--mat-slide-toggle-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  transition: opacity 75ms linear;
}

.mdc-switch__icons {
  position: relative;
  height: 100%;
  width: 100%;
  z-index: 1;
  transform: translateZ(0);
}
.mdc-switch--disabled.mdc-switch--unselected .mdc-switch__icons {
  opacity: var(--mat-slide-toggle-disabled-unselected-icon-opacity, 0.38);
}
.mdc-switch--disabled.mdc-switch--selected .mdc-switch__icons {
  opacity: var(--mat-slide-toggle-disabled-selected-icon-opacity, 0.38);
}

.mdc-switch__icon {
  bottom: 0;
  left: 0;
  margin: auto;
  position: absolute;
  right: 0;
  top: 0;
  opacity: 0;
  transition: opacity 30ms 0ms cubic-bezier(0.4, 0, 1, 1);
}
.mdc-switch--unselected .mdc-switch__icon {
  width: var(--mat-slide-toggle-unselected-icon-size, 16px);
  height: var(--mat-slide-toggle-unselected-icon-size, 16px);
  fill: var(--mat-slide-toggle-unselected-icon-color, var(--mat-sys-surface-variant));
}
.mdc-switch--unselected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--mat-slide-toggle-disabled-unselected-icon-color, var(--mat-sys-surface-variant));
}
.mdc-switch--selected .mdc-switch__icon {
  width: var(--mat-slide-toggle-selected-icon-size, 16px);
  height: var(--mat-slide-toggle-selected-icon-size, 16px);
  fill: var(--mat-slide-toggle-selected-icon-color, var(--mat-sys-on-primary-container));
}
.mdc-switch--selected.mdc-switch--disabled .mdc-switch__icon {
  fill: var(--mat-slide-toggle-disabled-selected-icon-color, var(--mat-sys-on-surface));
}

.mdc-switch--selected .mdc-switch__icon--on,
.mdc-switch--unselected .mdc-switch__icon--off {
  opacity: 1;
  transition: opacity 45ms 30ms cubic-bezier(0, 0, 0.2, 1);
}

.mat-mdc-slide-toggle {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  outline: 0;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple,
.mat-mdc-slide-toggle .mdc-switch__ripple::after {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-slide-toggle .mat-mdc-slide-toggle-ripple:not(:empty),
.mat-mdc-slide-toggle .mdc-switch__ripple::after:not(:empty) {
  transform: translateZ(0);
}
.mat-mdc-slide-toggle.mat-mdc-slide-toggle-focused .mat-focus-indicator::before {
  content: "";
}
.mat-mdc-slide-toggle .mat-internal-form-field {
  color: var(--mat-slide-toggle-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-slide-toggle-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-slide-toggle-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-slide-toggle-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-slide-toggle-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-slide-toggle-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-slide-toggle .mat-ripple-element {
  opacity: 0.12;
}
.mat-mdc-slide-toggle .mat-focus-indicator::before {
  border-radius: 50%;
}
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle-track,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__icon,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__handle::after,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::before,
.mat-mdc-slide-toggle._mat-animation-noopable .mdc-switch__track::after {
  transition: none;
}
.mat-mdc-slide-toggle .mdc-switch:enabled + .mdc-label {
  cursor: pointer;
}
.mat-mdc-slide-toggle .mdc-switch--disabled + label {
  color: var(--mat-slide-toggle-disabled-label-text-color, var(--mat-sys-on-surface));
}
.mat-mdc-slide-toggle label:empty {
  display: none;
}

.mat-mdc-slide-toggle-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-slide-toggle-touch-target-size, 48px);
  width: 100%;
  transform: translate(-50%, -50%);
  display: var(--mat-slide-toggle-touch-target-display, block);
}
[dir=rtl] .mat-mdc-slide-toggle-touch-target {
  left: auto;
  right: 50%;
  transform: translate(50%, -50%);
}
`],encapsulation:2})}return n})(),an=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=N({type:n});static \u0275inj=R({imports:[kt,we]})}return n})();var St=new X("MAT_DATE_LOCALE",{providedIn:"root",factory:()=>p(aa)}),Me="Method not implemented",E=class{locale;_localeChanges=new Z;localeChanges=this._localeChanges;setTime(r,e,t,a){throw new Error(Me)}getHours(r){throw new Error(Me)}getMinutes(r){throw new Error(Me)}getSeconds(r){throw new Error(Me)}parseTime(r,e){throw new Error(Me)}addSeconds(r,e){throw new Error(Me)}getValidDateOrNull(r){return this.isDateInstance(r)&&this.isValid(r)?r:null}deserialize(r){return r==null||this.isDateInstance(r)&&this.isValid(r)?r:this.invalid()}setLocale(r){this.locale=r,this._localeChanges.next()}compareDate(r,e){return this.getYear(r)-this.getYear(e)||this.getMonth(r)-this.getMonth(e)||this.getDate(r)-this.getDate(e)}compareTime(r,e){return this.getHours(r)-this.getHours(e)||this.getMinutes(r)-this.getMinutes(e)||this.getSeconds(r)-this.getSeconds(e)}sameDate(r,e){if(r&&e){let t=this.isValid(r),a=this.isValid(e);return t&&a?!this.compareDate(r,e):t==a}return r==e}sameTime(r,e){if(r&&e){let t=this.isValid(r),a=this.isValid(e);return t&&a?!this.compareTime(r,e):t==a}return r==e}clampDate(r,e,t){return e&&this.compareDate(r,e)<0?e:t&&this.compareDate(r,t)>0?t:r}},ge=new X("mat-date-formats");function Rn(n,r){return this._trackRow(r)}var ln=(n,r)=>r.id;function Nn(n,r){if(n&1&&($(0,"tr",0)(1,"td",3),l(2),K()()),n&2){let e=u();d(),z("padding-top",e._cellPadding)("padding-bottom",e._cellPadding),M("colspan",e.numCols),d(),_(" ",e.label," ")}}function Ln(n,r){if(n&1&&($(0,"td",3),l(1),K()),n&2){let e=u(2);z("padding-top",e._cellPadding)("padding-bottom",e._cellPadding),M("colspan",e._firstRowOffset),d(),_(" ",e._firstRowOffset>=e.labelMinRequiredCells?e.label:""," ")}}function Bn(n,r){if(n&1){let e=k();$(0,"td",6)(1,"button",7),Jt("click",function(a){let i=v(e).$implicit,c=u(2);return y(c._cellClicked(i,a))})("focus",function(a){let i=v(e).$implicit,c=u(2);return y(c._emitActiveDateChange(i,a))}),$(2,"span",8),l(3),K(),Dt(4,"span",9),K()()}if(n&2){let e=r.$implicit,t=r.$index,a=u().$index,i=u();z("width",i._cellWidth)("padding-top",i._cellPadding)("padding-bottom",i._cellPadding),M("data-mat-row",a)("data-mat-col",t),d(),Ce(e.cssClasses),S("mat-calendar-body-disabled",!e.enabled)("mat-calendar-body-active",i._isActiveCell(a,t))("mat-calendar-body-range-start",i._isRangeStart(e.compareValue))("mat-calendar-body-range-end",i._isRangeEnd(e.compareValue))("mat-calendar-body-in-range",i._isInRange(e.compareValue))("mat-calendar-body-comparison-bridge-start",i._isComparisonBridgeStart(e.compareValue,a,t))("mat-calendar-body-comparison-bridge-end",i._isComparisonBridgeEnd(e.compareValue,a,t))("mat-calendar-body-comparison-start",i._isComparisonStart(e.compareValue))("mat-calendar-body-comparison-end",i._isComparisonEnd(e.compareValue))("mat-calendar-body-in-comparison-range",i._isInComparisonRange(e.compareValue))("mat-calendar-body-preview-start",i._isPreviewStart(e.compareValue))("mat-calendar-body-preview-end",i._isPreviewEnd(e.compareValue))("mat-calendar-body-in-preview",i._isInPreview(e.compareValue)),ie("tabIndex",i._isActiveCell(a,t)?0:-1),M("aria-label",e.ariaLabel)("aria-disabled",!e.enabled||null)("aria-pressed",i._isSelected(e.compareValue))("aria-current",i.todayValue===e.compareValue?"date":null)("aria-describedby",i._getDescribedby(e.compareValue)),d(),S("mat-calendar-body-selected",i._isSelected(e.compareValue))("mat-calendar-body-comparison-identical",i._isComparisonIdentical(e.compareValue))("mat-calendar-body-today",i.todayValue===e.compareValue),d(),_(" ",e.displayValue," ")}}function zn(n,r){if(n&1&&($(0,"tr",1),O(1,Ln,2,6,"td",4),fe(2,Bn,5,49,"td",5,ln),K()),n&2){let e=r.$implicit,t=r.$index,a=u();d(),A(t===0&&a._firstRowOffset?1:-1),d(),be(e)}}function Yn(n,r){if(n&1&&(o(0,"th",2)(1,"span",6),l(2),s(),o(3,"span",3),l(4),s()()),n&2){let e=r.$implicit;d(2),g(e.long),d(2),g(e.narrow)}}var Hn=["*"];function jn(n,r){}function qn(n,r){if(n&1){let e=k();o(0,"mat-month-view",4),j("activeDateChange",function(a){v(e);let i=u();return H(i.activeDate,a)||(i.activeDate=a),y(a)}),h("_userSelection",function(a){v(e);let i=u();return y(i._dateSelected(a))})("dragStarted",function(a){v(e);let i=u();return y(i._dragStarted(a))})("dragEnded",function(a){v(e);let i=u();return y(i._dragEnded(a))}),s()}if(n&2){let e=u();Y("activeDate",e.activeDate),m("selected",e.selected)("dateFilter",e.dateFilter)("maxDate",e.maxDate)("minDate",e.minDate)("dateClass",e.dateClass)("comparisonStart",e.comparisonStart)("comparisonEnd",e.comparisonEnd)("startDateAccessibleName",e.startDateAccessibleName)("endDateAccessibleName",e.endDateAccessibleName)("activeDrag",e._activeDrag)}}function Wn(n,r){if(n&1){let e=k();o(0,"mat-year-view",5),j("activeDateChange",function(a){v(e);let i=u();return H(i.activeDate,a)||(i.activeDate=a),y(a)}),h("monthSelected",function(a){v(e);let i=u();return y(i._monthSelectedInYearView(a))})("selectedChange",function(a){v(e);let i=u();return y(i._goToDateInView(a,"month"))}),s()}if(n&2){let e=u();Y("activeDate",e.activeDate),m("selected",e.selected)("dateFilter",e.dateFilter)("maxDate",e.maxDate)("minDate",e.minDate)("dateClass",e.dateClass)}}function $n(n,r){if(n&1){let e=k();o(0,"mat-multi-year-view",6),j("activeDateChange",function(a){v(e);let i=u();return H(i.activeDate,a)||(i.activeDate=a),y(a)}),h("yearSelected",function(a){v(e);let i=u();return y(i._yearSelectedInMultiYearView(a))})("selectedChange",function(a){v(e);let i=u();return y(i._goToDateInView(a,"year"))}),s()}if(n&2){let e=u();Y("activeDate",e.activeDate),m("selected",e.selected)("dateFilter",e.dateFilter)("maxDate",e.maxDate)("minDate",e.minDate)("dateClass",e.dateClass)}}function Kn(n,r){}var Gn=["button"],Un=[[["","matDatepickerToggleIcon",""]]],Qn=["[matDatepickerToggleIcon]"];function Zn(n,r){n&1&&(I(),o(0,"svg",2),f(1,"path",3),s())}var Oe=(()=>{class n{changes=new Z;calendarLabel="Calendar";openCalendarLabel="Open calendar";closeCalendarLabel="Close calendar";prevMonthLabel="Previous month";nextMonthLabel="Next month";prevYearLabel="Previous year";nextYearLabel="Next year";prevMultiYearLabel="Previous 24 years";nextMultiYearLabel="Next 24 years";switchToMonthViewLabel="Choose date";switchToMultiYearViewLabel="Choose month and year";startDateLabel="Start date";endDateLabel="End date";comparisonDateLabel="Comparison range";formatYearRange(e,t){return`${e} \u2013 ${t}`}formatYearRangeLabel(e,t){return`${e} to ${t}`}static \u0275fac=function(t){return new(t||n)};static \u0275prov=de({token:n,factory:n.\u0275fac})}return n})(),Xn=0,Ve=class{value;displayValue;ariaLabel;enabled;compareValue;rawValue;id=Xn++;cssClasses;constructor(r,e,t,a,i,c=r,D){this.value=r,this.displayValue=e,this.ariaLabel=t,this.enabled=a,this.compareValue=c,this.rawValue=D,this.cssClasses=i instanceof Set?Array.from(i):i}},Jn={passive:!1,capture:!0},dt={passive:!0,capture:!0},nn={passive:!0},Se=(()=>{class n{_elementRef=p(_e);_ngZone=p(vt);_platform=p(fa);_intl=p(Oe);_eventCleanups;_skipNextFocus=!1;_focusActiveCellAfterViewChecked=!1;label;rows;todayValue;startValue;endValue;labelMinRequiredCells;numCols=7;activeCell=0;ngAfterViewChecked(){this._focusActiveCellAfterViewChecked&&(this._focusActiveCell(),this._focusActiveCellAfterViewChecked=!1)}isRange=!1;cellAspectRatio=1;comparisonStart=null;comparisonEnd=null;previewStart=null;previewEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedValueChange=new C;previewChange=new C;activeDateChange=new C;dragStarted=new C;dragEnded=new C;_firstRowOffset;_cellPadding;_cellWidth;_startDateLabelId;_endDateLabelId;_comparisonStartDateLabelId;_comparisonEndDateLabelId;_didDragSinceMouseDown=!1;_injector=p(Gt);comparisonDateAccessibleName=this._intl.comparisonDateLabel;_trackRow=e=>e;constructor(){let e=p(yt),t=p(pe);this._startDateLabelId=t.getId("mat-calendar-body-start-"),this._endDateLabelId=t.getId("mat-calendar-body-end-"),this._comparisonStartDateLabelId=t.getId("mat-calendar-body-comparison-start-"),this._comparisonEndDateLabelId=t.getId("mat-calendar-body-comparison-end-"),p(me).load(Xe),this._ngZone.runOutsideAngular(()=>{let a=this._elementRef.nativeElement,i=[e.listen(a,"touchmove",this._touchmoveHandler,Jn),e.listen(a,"mouseenter",this._enterHandler,dt),e.listen(a,"focus",this._enterHandler,dt),e.listen(a,"mouseleave",this._leaveHandler,dt),e.listen(a,"blur",this._leaveHandler,dt),e.listen(a,"mousedown",this._mousedownHandler,nn),e.listen(a,"touchstart",this._mousedownHandler,nn)];this._platform.isBrowser&&i.push(e.listen("window","mouseup",this._mouseupHandler),e.listen("window","touchend",this._touchendHandler)),this._eventCleanups=i})}_cellClicked(e,t){this._didDragSinceMouseDown||e.enabled&&this.selectedValueChange.emit({value:e.value,event:t})}_emitActiveDateChange(e,t){e.enabled&&this.activeDateChange.emit({value:e.value,event:t})}_isSelected(e){return this.startValue===e||this.endValue===e}ngOnChanges(e){let t=e.numCols,{rows:a,numCols:i}=this;(e.rows||t)&&(this._firstRowOffset=a&&a.length&&a[0].length?i-a[0].length:0),(e.cellAspectRatio||t||!this._cellPadding)&&(this._cellPadding=`${50*this.cellAspectRatio/i}%`),(t||!this._cellWidth)&&(this._cellWidth=`${100/i}%`)}ngOnDestroy(){this._eventCleanups.forEach(e=>e())}_isActiveCell(e,t){let a=e*this.numCols+t;return e&&(a-=this._firstRowOffset),a==this.activeCell}_focusActiveCell(e=!0){Ut(()=>{setTimeout(()=>{let t=this._elementRef.nativeElement.querySelector(".mat-calendar-body-active");t&&(e||(this._skipNextFocus=!0),t.focus())})},{injector:this._injector})}_scheduleFocusActiveCellAfterViewChecked(){this._focusActiveCellAfterViewChecked=!0}_isRangeStart(e){return Et(e,this.startValue,this.endValue)}_isRangeEnd(e){return It(e,this.startValue,this.endValue)}_isInRange(e){return Pt(e,this.startValue,this.endValue,this.isRange)}_isComparisonStart(e){return Et(e,this.comparisonStart,this.comparisonEnd)}_isComparisonBridgeStart(e,t,a){if(!this._isComparisonStart(e)||this._isRangeStart(e)||!this._isInRange(e))return!1;let i=this.rows[t][a-1];if(!i){let c=this.rows[t-1];i=c&&c[c.length-1]}return i&&!this._isRangeEnd(i.compareValue)}_isComparisonBridgeEnd(e,t,a){if(!this._isComparisonEnd(e)||this._isRangeEnd(e)||!this._isInRange(e))return!1;let i=this.rows[t][a+1];if(!i){let c=this.rows[t+1];i=c&&c[0]}return i&&!this._isRangeStart(i.compareValue)}_isComparisonEnd(e){return It(e,this.comparisonStart,this.comparisonEnd)}_isInComparisonRange(e){return Pt(e,this.comparisonStart,this.comparisonEnd,this.isRange)}_isComparisonIdentical(e){return this.comparisonStart===this.comparisonEnd&&e===this.comparisonStart}_isPreviewStart(e){return Et(e,this.previewStart,this.previewEnd)}_isPreviewEnd(e){return It(e,this.previewStart,this.previewEnd)}_isInPreview(e){return Pt(e,this.previewStart,this.previewEnd,this.isRange)}_getDescribedby(e){if(!this.isRange)return null;if(this.startValue===e&&this.endValue===e)return`${this._startDateLabelId} ${this._endDateLabelId}`;if(this.startValue===e)return this._startDateLabelId;if(this.endValue===e)return this._endDateLabelId;if(this.comparisonStart!==null&&this.comparisonEnd!==null){if(e===this.comparisonStart&&e===this.comparisonEnd)return`${this._comparisonStartDateLabelId} ${this._comparisonEndDateLabelId}`;if(e===this.comparisonStart)return this._comparisonStartDateLabelId;if(e===this.comparisonEnd)return this._comparisonEndDateLabelId}return null}_enterHandler=e=>{if(this._skipNextFocus&&e.type==="focus"){this._skipNextFocus=!1;return}if(e.target&&this.isRange){let t=this._getCellFromElement(e.target);t&&this._ngZone.run(()=>this.previewChange.emit({value:t.enabled?t:null,event:e}))}};_touchmoveHandler=e=>{if(!this.isRange)return;let t=rn(e),a=t?this._getCellFromElement(t):null;t!==e.target&&(this._didDragSinceMouseDown=!0),At(e.target)&&e.preventDefault(),this._ngZone.run(()=>this.previewChange.emit({value:a?.enabled?a:null,event:e}))};_leaveHandler=e=>{this.previewEnd!==null&&this.isRange&&(e.type!=="blur"&&(this._didDragSinceMouseDown=!0),e.target&&this._getCellFromElement(e.target)&&!(e.relatedTarget&&this._getCellFromElement(e.relatedTarget))&&this._ngZone.run(()=>this.previewChange.emit({value:null,event:e})))};_mousedownHandler=e=>{if(!this.isRange)return;this._didDragSinceMouseDown=!1;let t=e.target&&this._getCellFromElement(e.target);!t||!this._isInRange(t.compareValue)||this._ngZone.run(()=>{this.dragStarted.emit({value:t.rawValue,event:e})})};_mouseupHandler=e=>{if(!this.isRange)return;let t=At(e.target);if(!t){this._ngZone.run(()=>{this.dragEnded.emit({value:null,event:e})});return}t.closest(".mat-calendar-body")===this._elementRef.nativeElement&&this._ngZone.run(()=>{let a=this._getCellFromElement(t);this.dragEnded.emit({value:a?.rawValue??null,event:e})})};_touchendHandler=e=>{let t=rn(e);t&&this._mouseupHandler({target:t})};_getCellFromElement(e){let t=At(e);if(t){let a=t.getAttribute("data-mat-row"),i=t.getAttribute("data-mat-col");if(a&&i)return this.rows[parseInt(a)]?.[parseInt(i)]||null}return null}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["","mat-calendar-body",""]],hostAttrs:[1,"mat-calendar-body"],inputs:{label:"label",rows:"rows",todayValue:"todayValue",startValue:"startValue",endValue:"endValue",labelMinRequiredCells:"labelMinRequiredCells",numCols:"numCols",activeCell:"activeCell",isRange:"isRange",cellAspectRatio:"cellAspectRatio",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",previewStart:"previewStart",previewEnd:"previewEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName"},outputs:{selectedValueChange:"selectedValueChange",previewChange:"previewChange",activeDateChange:"activeDateChange",dragStarted:"dragStarted",dragEnded:"dragEnded"},exportAs:["matCalendarBody"],features:[ne],decls:11,vars:11,consts:[["aria-hidden","true"],["role","row"],[1,"mat-calendar-body-hidden-label",3,"id"],[1,"mat-calendar-body-label"],[1,"mat-calendar-body-label",3,"paddingTop","paddingBottom"],["role","gridcell",1,"mat-calendar-body-cell-container",3,"width","paddingTop","paddingBottom"],["role","gridcell",1,"mat-calendar-body-cell-container"],["type","button",1,"mat-calendar-body-cell",3,"click","focus","tabindex"],[1,"mat-calendar-body-cell-content","mat-focus-indicator"],["aria-hidden","true",1,"mat-calendar-body-cell-preview"]],template:function(t,a){t&1&&(O(0,Nn,3,6,"tr",0),fe(1,zn,4,1,"tr",1,Rn,!0),$(3,"span",2),l(4),K(),$(5,"span",2),l(6),K(),$(7,"span",2),l(8),K(),$(9,"span",2),l(10),K()),t&2&&(A(a._firstRowOffset<a.labelMinRequiredCells?0:-1),d(),be(a.rows),d(2),ie("id",a._startDateLabelId),d(),_(" ",a.startDateAccessibleName,`
`),d(),ie("id",a._endDateLabelId),d(),_(" ",a.endDateAccessibleName,`
`),d(),ie("id",a._comparisonStartDateLabelId),d(),ae(" ",a.comparisonDateAccessibleName," ",a.startDateAccessibleName,`
`),d(),ie("id",a._comparisonEndDateLabelId),d(),ae(" ",a.comparisonDateAccessibleName," ",a.endDateAccessibleName,`
`))},styles:[`.mat-calendar-body {
  min-width: 224px;
}

.mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--mat-datepicker-calendar-date-today-outline-color, var(--mat-sys-primary));
}

.mat-calendar-body-label {
  height: 0;
  line-height: 0;
  text-align: start;
  padding-left: 4.7142857143%;
  padding-right: 4.7142857143%;
  font-size: var(--mat-datepicker-calendar-body-label-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-datepicker-calendar-body-label-text-weight, var(--mat-sys-title-small-weight));
  color: var(--mat-datepicker-calendar-body-label-text-color, var(--mat-sys-on-surface));
}

.mat-calendar-body-hidden-label {
  display: none;
}

.mat-calendar-body-cell-container {
  position: relative;
  height: 0;
  line-height: 0;
}

.mat-calendar-body-cell {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: none;
  text-align: center;
  outline: none;
  margin: 0;
  font-family: var(--mat-datepicker-calendar-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-datepicker-calendar-text-size, var(--mat-sys-body-medium-size));
  -webkit-user-select: none;
  user-select: none;
  cursor: pointer;
  outline: none;
  border: none;
  -webkit-tap-highlight-color: transparent;
}
.mat-calendar-body-cell::-moz-focus-inner {
  border: 0;
}

.mat-calendar-body-cell::before,
.mat-calendar-body-cell::after,
.mat-calendar-body-cell-preview {
  content: "";
  position: absolute;
  top: 5%;
  left: 0;
  z-index: 0;
  box-sizing: border-box;
  display: block;
  height: 90%;
  width: 100%;
}

.mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-start::after,
.mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
.mat-calendar-body-comparison-start::after,
.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 5%;
  width: 95%;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-start:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-start:not(.mat-calendar-body-comparison-bridge-start)::before,
[dir=rtl] .mat-calendar-body-comparison-start::after,
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  left: 0;
  border-radius: 0;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
.mat-calendar-body-comparison-end::after,
.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}
[dir=rtl] .mat-calendar-body-range-end:not(.mat-calendar-body-in-comparison-range)::before,
[dir=rtl] .mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-end:not(.mat-calendar-body-comparison-bridge-end)::before,
[dir=rtl] .mat-calendar-body-comparison-end::after,
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  left: 5%;
  border-radius: 0;
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

[dir=rtl] .mat-calendar-body-comparison-bridge-start.mat-calendar-body-range-end::after,
[dir=rtl] .mat-calendar-body-comparison-bridge-end.mat-calendar-body-range-start::after {
  width: 95%;
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.mat-calendar-body-comparison-start.mat-calendar-body-range-end::after, [dir=rtl] .mat-calendar-body-comparison-start.mat-calendar-body-range-end::after,
.mat-calendar-body-comparison-end.mat-calendar-body-range-start::after,
[dir=rtl] .mat-calendar-body-comparison-end.mat-calendar-body-range-start::after {
  width: 90%;
}

.mat-calendar-body-in-preview {
  color: var(--mat-datepicker-calendar-date-preview-state-outline-color, var(--mat-sys-primary));
}
.mat-calendar-body-in-preview .mat-calendar-body-cell-preview {
  border-top: dashed 1px;
  border-bottom: dashed 1px;
}

.mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-start .mat-calendar-body-cell-preview {
  border-left: 0;
  border-right: dashed 1px;
}

.mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: dashed 1px;
}
[dir=rtl] .mat-calendar-body-preview-end .mat-calendar-body-cell-preview {
  border-right: 0;
  border-left: dashed 1px;
}

.mat-calendar-body-disabled {
  cursor: default;
}
.mat-calendar-body-disabled > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  color: var(--mat-datepicker-calendar-date-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-disabled > .mat-calendar-body-today:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  border-color: var(--mat-datepicker-calendar-date-today-disabled-state-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-calendar-body-disabled {
    opacity: 0.5;
  }
}

.mat-calendar-body-cell-content {
  top: 5%;
  left: 5%;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 90%;
  height: 90%;
  line-height: 1;
  border-width: 1px;
  border-style: solid;
  border-radius: 999px;
  color: var(--mat-datepicker-calendar-date-text-color, var(--mat-sys-on-surface));
  border-color: var(--mat-datepicker-calendar-date-outline-color, transparent);
}
.mat-calendar-body-cell-content.mat-focus-indicator {
  position: absolute;
}
@media (forced-colors: active) {
  .mat-calendar-body-cell-content {
    border: none;
  }
}

.cdk-keyboard-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical), .cdk-program-focused .mat-calendar-body-active > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
  background-color: var(--mat-datepicker-calendar-date-focus-state-background-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}

@media (hover: hover) {
  .mat-calendar-body-cell:not(.mat-calendar-body-disabled):hover > .mat-calendar-body-cell-content:not(.mat-calendar-body-selected):not(.mat-calendar-body-comparison-identical) {
    background-color: var(--mat-datepicker-calendar-date-hover-state-background-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
  }
}
.mat-calendar-body-selected {
  background-color: var(--mat-datepicker-calendar-date-selected-state-background-color, var(--mat-sys-primary));
  color: var(--mat-datepicker-calendar-date-selected-state-text-color, var(--mat-sys-on-primary));
}
.mat-calendar-body-disabled > .mat-calendar-body-selected {
  background-color: var(--mat-datepicker-calendar-date-selected-disabled-state-background-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-calendar-body-selected.mat-calendar-body-today {
  box-shadow: inset 0 0 0 1px var(--mat-datepicker-calendar-date-today-selected-state-outline-color, var(--mat-sys-primary));
}

.mat-calendar-body-in-range::before {
  background: var(--mat-datepicker-calendar-date-in-range-state-background-color, var(--mat-sys-primary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range::before {
  background: var(--mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--mat-sys-tertiary-container));
}

.mat-calendar-body-comparison-bridge-start::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-end::before {
  background: linear-gradient(to right, var(--mat-datepicker-calendar-date-in-range-state-background-color, var(--mat-sys-primary-container)) 50%, var(--mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-comparison-bridge-end::before,
[dir=rtl] .mat-calendar-body-comparison-bridge-start::before {
  background: linear-gradient(to left, var(--mat-datepicker-calendar-date-in-range-state-background-color, var(--mat-sys-primary-container)) 50%, var(--mat-datepicker-calendar-date-in-comparison-range-state-background-color, var(--mat-sys-tertiary-container)) 50%);
}

.mat-calendar-body-in-range > .mat-calendar-body-comparison-identical,
.mat-calendar-body-in-comparison-range.mat-calendar-body-in-range::after {
  background: var(--mat-datepicker-calendar-date-in-overlap-range-state-background-color, var(--mat-sys-secondary-container));
}

.mat-calendar-body-comparison-identical.mat-calendar-body-selected,
.mat-calendar-body-in-comparison-range > .mat-calendar-body-selected {
  background: var(--mat-datepicker-calendar-date-in-overlap-range-selected-state-background-color, var(--mat-sys-secondary));
}

@media (forced-colors: active) {
  .mat-datepicker-popup:not(:empty),
  .mat-calendar-body-cell:not(.mat-calendar-body-in-range) .mat-calendar-body-selected {
    outline: solid 1px;
  }
  .mat-calendar-body-today {
    outline: dotted 1px;
  }
  .mat-calendar-body-cell::before,
  .mat-calendar-body-cell::after,
  .mat-calendar-body-selected {
    background: none;
  }
  .mat-calendar-body-in-range::before,
  .mat-calendar-body-comparison-bridge-start::before,
  .mat-calendar-body-comparison-bridge-end::before {
    border-top: solid 1px;
    border-bottom: solid 1px;
  }
  .mat-calendar-body-range-start::before {
    border-left: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-start::before {
    border-left: 0;
    border-right: solid 1px;
  }
  .mat-calendar-body-range-end::before {
    border-right: solid 1px;
  }
  [dir=rtl] .mat-calendar-body-range-end::before {
    border-right: 0;
    border-left: solid 1px;
  }
  .mat-calendar-body-in-comparison-range::before {
    border-top: dashed 1px;
    border-bottom: dashed 1px;
  }
  .mat-calendar-body-comparison-start::before {
    border-left: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-start::before {
    border-left: 0;
    border-right: dashed 1px;
  }
  .mat-calendar-body-comparison-end::before {
    border-right: dashed 1px;
  }
  [dir=rtl] .mat-calendar-body-comparison-end::before {
    border-right: 0;
    border-left: dashed 1px;
  }
}
`],encapsulation:2})}return n})();function Ot(n){return n?.nodeName==="TD"}function At(n){let r;return Ot(n)?r=n:Ot(n.parentNode)?r=n.parentNode:Ot(n.parentNode?.parentNode)&&(r=n.parentNode.parentNode),r?.getAttribute("data-mat-row")!=null?r:null}function Et(n,r,e){return e!==null&&r!==e&&n<e&&n===r}function It(n,r,e){return r!==null&&r!==e&&n>=r&&n===e}function Pt(n,r,e,t){return t&&r!==null&&e!==null&&r!==e&&n>=r&&n<=e}function rn(n){let r=n.changedTouches[0];return document.elementFromPoint(r.clientX,r.clientY)}var W=class{start;end;_disableStructuralEquivalency;constructor(r,e){this.start=r,this.end=e}},lt=(()=>{class n{selection;_adapter;_selectionChanged=new Z;selectionChanged=this._selectionChanged;constructor(e,t){this.selection=e,this._adapter=t,this.selection=e}updateSelection(e,t){let a=this.selection;this.selection=e,this._selectionChanged.next({selection:e,source:t,oldValue:a})}ngOnDestroy(){this._selectionChanged.complete()}_isValidDateInstance(e){return this._adapter.isDateInstance(e)&&this._adapter.isValid(e)}static \u0275fac=function(t){Qt()};static \u0275prov=bt({token:n,factory:n.\u0275fac})}return n})(),ei=(()=>{class n extends lt{constructor(e){super(null,e)}add(e){super.updateSelection(e,this)}isValid(){return this.selection!=null&&this._isValidDateInstance(this.selection)}isComplete(){return this.selection!=null}clone(){let e=new n(this._adapter);return e.updateSelection(this.selection,this),e}static \u0275fac=function(t){return new(t||n)(Kt(E))};static \u0275prov=bt({token:n,factory:n.\u0275fac})}return n})();var ti={provide:lt,useFactory:()=>p(lt,{optional:!0,skipSelf:!0})||new ei(p(E))};var cn=new X("MAT_DATE_RANGE_SELECTION_STRATEGY");var Ft=7,ai=0,on=(()=>{class n{_changeDetectorRef=p(q);_dateFormats=p(ge,{optional:!0});_dateAdapter=p(E,{optional:!0});_dir=p(Qe,{optional:!0});_rangeStrategy=p(cn,{optional:!0});_rerenderSubscription=Ae.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._hasSameMonthAndYear(t,this._activeDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof W?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setRanges(this._selected)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;activeDrag=null;selectedChange=new C;_userSelection=new C;dragStarted=new C;dragEnded=new C;activeDateChange=new C;_matCalendarBody;_monthLabel=x("");_weeks=x([]);_firstWeekOffset=x(0);_rangeStart=x(null);_rangeEnd=x(null);_comparisonRangeStart=x(null);_comparisonRangeEnd=x(null);_previewStart=x(null);_previewEnd=x(null);_isRange=x(!1);_todayDate=x(null);_weekdays=x([]);constructor(){p(me).load(Ue),this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Le(null)).subscribe(()=>this._init())}ngOnChanges(e){let t=e.comparisonStart||e.comparisonEnd;t&&!t.firstChange&&this._setRanges(this.selected),e.activeDrag&&!this.activeDrag&&this._clearPreview()}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_dateSelected(e){let t=e.value,a=this._getDateFromDayOfMonth(t),i,c;this._selected instanceof W?(i=this._getDateInCurrentMonth(this._selected.start),c=this._getDateInCurrentMonth(this._selected.end)):i=c=this._getDateInCurrentMonth(this._selected),(i!==t||c!==t)&&this.selectedChange.emit(a),this._userSelection.emit({value:a,event:e.event}),this._clearPreview(),this._changeDetectorRef.markForCheck()}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromDayOfMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this._activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,-7);break;case 40:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,7);break;case 36:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,1-this._dateAdapter.getDate(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarDays(this._activeDate,this._dateAdapter.getNumDaysInMonth(this._activeDate)-this._dateAdapter.getDate(this._activeDate));break;case 33:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,-1):this._dateAdapter.addCalendarMonths(this._activeDate,-1);break;case 34:this.activeDate=e.altKey?this._dateAdapter.addCalendarYears(this._activeDate,1):this._dateAdapter.addCalendarMonths(this._activeDate,1);break;case 13:case 32:this._selectionKeyPressed=!0,this._canSelect(this._activeDate)&&e.preventDefault();return;case 27:this._previewEnd()!=null&&!Da(e)&&(this._clearPreview(),this.activeDrag?this.dragEnded.emit({value:null,event:e}):(this.selectedChange.emit(null),this._userSelection.emit({value:null,event:e})),e.preventDefault(),e.stopPropagation());return;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._canSelect(this._activeDate)&&this._dateSelected({value:this._dateAdapter.getDate(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setRanges(this.selected),this._todayDate.set(this._getCellCompareValue(this._dateAdapter.today())),this._monthLabel.set(this._dateFormats.display.monthLabel?this._dateAdapter.format(this.activeDate,this._dateFormats.display.monthLabel):this._dateAdapter.getMonthNames("short")[this._dateAdapter.getMonth(this.activeDate)].toLocaleUpperCase());let e=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),1);this._firstWeekOffset.set((Ft+this._dateAdapter.getDayOfWeek(e)-this._dateAdapter.getFirstDayOfWeek())%Ft),this._initWeekdays(),this._createWeekCells(),this._changeDetectorRef.markForCheck()}_focusActiveCell(e){this._matCalendarBody._focusActiveCell(e)}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_previewChanged({event:e,value:t}){if(this._rangeStrategy){let a=t?t.rawValue:null,i=this._rangeStrategy.createPreview(a,this.selected,e);if(this._previewStart.set(this._getCellCompareValue(i.start)),this._previewEnd.set(this._getCellCompareValue(i.end)),this.activeDrag&&a){let c=this._rangeStrategy.createDrag?.(this.activeDrag.value,this.selected,a,e);c&&(this._previewStart.set(this._getCellCompareValue(c.start)),this._previewEnd.set(this._getCellCompareValue(c.end)))}}}_dragEnded(e){if(this.activeDrag)if(e.value){let t=this._rangeStrategy?.createDrag?.(this.activeDrag.value,this.selected,e.value,e.event);this.dragEnded.emit({value:t??null,event:e.event})}else this.dragEnded.emit({value:null,event:e.event})}_getDateFromDayOfMonth(e){return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),e)}_initWeekdays(){let e=this._dateAdapter.getFirstDayOfWeek(),t=this._dateAdapter.getDayOfWeekNames("narrow"),i=this._dateAdapter.getDayOfWeekNames("long").map((c,D)=>({long:c,narrow:t[D],id:ai++}));this._weekdays.set(i.slice(e).concat(i.slice(0,e)))}_createWeekCells(){let e=this._dateAdapter.getNumDaysInMonth(this.activeDate),t=this._dateAdapter.getDateNames(),a=[[]];for(let i=0,c=this._firstWeekOffset();i<e;i++,c++){c==Ft&&(a.push([]),c=0);let D=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),this._dateAdapter.getMonth(this.activeDate),i+1),fn=this._shouldEnableDate(D),bn=this._dateAdapter.format(D,this._dateFormats.display.dateA11yLabel),vn=this.dateClass?this.dateClass(D,"month"):void 0;a[a.length-1].push(new Ve(i+1,t[i],bn,fn,vn,this._getCellCompareValue(D),D))}this._weeks.set(a)}_shouldEnableDate(e){return!!e&&(!this.minDate||this._dateAdapter.compareDate(e,this.minDate)>=0)&&(!this.maxDate||this._dateAdapter.compareDate(e,this.maxDate)<=0)&&(!this.dateFilter||this.dateFilter(e))}_getDateInCurrentMonth(e){return e&&this._hasSameMonthAndYear(e,this.activeDate)?this._dateAdapter.getDate(e):null}_hasSameMonthAndYear(e,t){return!!(e&&t&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t)&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t))}_getCellCompareValue(e){if(e){let t=this._dateAdapter.getYear(e),a=this._dateAdapter.getMonth(e),i=this._dateAdapter.getDate(e);return new Date(t,a,i).getTime()}return null}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setRanges(e){e instanceof W?(this._rangeStart.set(this._getCellCompareValue(e.start)),this._rangeEnd.set(this._getCellCompareValue(e.end)),this._isRange.set(!0)):(this._rangeStart.set(this._getCellCompareValue(e)),this._rangeEnd.set(this._rangeStart()),this._isRange.set(!1)),this._comparisonRangeStart.set(this._getCellCompareValue(this.comparisonStart)),this._comparisonRangeEnd.set(this._getCellCompareValue(this.comparisonEnd))}_canSelect(e){return!this.dateFilter||this.dateFilter(e)}_clearPreview(){this._previewStart.set(null),this._previewEnd.set(null)}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["mat-month-view"]],viewQuery:function(t,a){if(t&1&&te(Se,5),t&2){let i;L(i=B())&&(a._matCalendarBody=i.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName",activeDrag:"activeDrag"},outputs:{selectedChange:"selectedChange",_userSelection:"_userSelection",dragStarted:"dragStarted",dragEnded:"dragEnded",activeDateChange:"activeDateChange"},exportAs:["matMonthView"],features:[ne],decls:8,vars:14,consts:[["role","grid",1,"mat-calendar-table"],[1,"mat-calendar-table-header"],["scope","col"],["aria-hidden","true"],["colspan","7",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","previewChange","dragStarted","dragEnded","keyup","keydown","label","rows","todayValue","startValue","endValue","comparisonStart","comparisonEnd","previewStart","previewEnd","isRange","labelMinRequiredCells","activeCell","startDateAccessibleName","endDateAccessibleName"],[1,"cdk-visually-hidden"]],template:function(t,a){t&1&&(o(0,"table",0)(1,"thead",1)(2,"tr"),fe(3,Yn,5,2,"th",2,ln),s(),o(5,"tr",3),f(6,"th",4),s()(),o(7,"tbody",5),h("selectedValueChange",function(c){return a._dateSelected(c)})("activeDateChange",function(c){return a._updateActiveDate(c)})("previewChange",function(c){return a._previewChanged(c)})("dragStarted",function(c){return a.dragStarted.emit(c)})("dragEnded",function(c){return a._dragEnded(c)})("keyup",function(c){return a._handleCalendarBodyKeyup(c)})("keydown",function(c){return a._handleCalendarBodyKeydown(c)}),s()()),t&2&&(d(3),be(a._weekdays()),d(4),m("label",a._monthLabel())("rows",a._weeks())("todayValue",a._todayDate())("startValue",a._rangeStart())("endValue",a._rangeEnd())("comparisonStart",a._comparisonRangeStart())("comparisonEnd",a._comparisonRangeEnd())("previewStart",a._previewStart())("previewEnd",a._previewEnd())("isRange",a._isRange())("labelMinRequiredCells",3)("activeCell",a._dateAdapter.getDate(a.activeDate)-1)("startDateAccessibleName",a.startDateAccessibleName)("endDateAccessibleName",a.endDateAccessibleName))},dependencies:[Se],encapsulation:2})}return n})(),T=24,Vt=4,sn=(()=>{class n{_changeDetectorRef=p(q);_dateAdapter=p(E,{optional:!0});_dir=p(Qe,{optional:!0});_rerenderSubscription=Ae.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),mn(this._dateAdapter,t,this._activeDate,this.minDate,this.maxDate)||this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof W?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedYear(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new C;yearSelected=new C;activeDateChange=new C;_matCalendarBody;_years=x([]);_todayYear=x(0);_selectedYear=x(null);constructor(){this._dateAdapter,this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Le(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_init(){this._todayYear.set(this._dateAdapter.getYear(this._dateAdapter.today()));let t=this._dateAdapter.getYear(this._activeDate)-Fe(this._dateAdapter,this.activeDate,this.minDate,this.maxDate),a=[];for(let i=0,c=[];i<T;i++)c.push(t+i),c.length==Vt&&(a.push(c.map(D=>this._createCellForYear(D))),c=[]);this._years.set(a),this._changeDetectorRef.markForCheck()}_yearSelected(e){let t=e.value,a=this._dateAdapter.createDate(t,0,1),i=this._getDateFromYear(t);this.yearSelected.emit(a),this.selectedChange.emit(i)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromYear(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Vt);break;case 40:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,Vt);break;case 36:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,-Fe(this._dateAdapter,this.activeDate,this.minDate,this.maxDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,T-Fe(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)-1);break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-T*10:-T);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?T*10:T);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked(),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._yearSelected({value:this._dateAdapter.getYear(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_getActiveCell(){return Fe(this._dateAdapter,this.activeDate,this.minDate,this.maxDate)}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getDateFromYear(e){let t=this._dateAdapter.getMonth(this.activeDate),a=this._dateAdapter.getNumDaysInMonth(this._dateAdapter.createDate(e,t,1));return this._dateAdapter.createDate(e,t,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForYear(e){let t=this._dateAdapter.createDate(e,0,1),a=this._dateAdapter.getYearName(t),i=this.dateClass?this.dateClass(t,"multi-year"):void 0;return new Ve(e,a,a,this._shouldEnableYear(e),i)}_shouldEnableYear(e){if(e==null||this.maxDate&&e>this._dateAdapter.getYear(this.maxDate)||this.minDate&&e<this._dateAdapter.getYear(this.minDate))return!1;if(!this.dateFilter)return!0;let t=this._dateAdapter.createDate(e,0,1);for(let a=t;this._dateAdapter.getYear(a)==e;a=this._dateAdapter.addCalendarDays(a,1))if(this.dateFilter(a))return!0;return!1}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setSelectedYear(e){if(this._selectedYear.set(null),e instanceof W){let t=e.start||e.end;t&&this._selectedYear.set(this._dateAdapter.getYear(t))}else e&&this._selectedYear.set(this._dateAdapter.getYear(e))}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["mat-multi-year-view"]],viewQuery:function(t,a){if(t&1&&te(Se,5),t&2){let i;L(i=B())&&(a._matCalendarBody=i.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass"},outputs:{selectedChange:"selectedChange",yearSelected:"yearSelected",activeDateChange:"activeDateChange"},exportAs:["matMultiYearView"],decls:5,vars:7,consts:[["role","grid",1,"mat-calendar-table"],["aria-hidden","true",1,"mat-calendar-table-header"],["colspan","4",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","keyup","keydown","rows","todayValue","startValue","endValue","numCols","cellAspectRatio","activeCell"]],template:function(t,a){t&1&&(o(0,"table",0)(1,"thead",1)(2,"tr"),f(3,"th",2),s()(),o(4,"tbody",3),h("selectedValueChange",function(c){return a._yearSelected(c)})("activeDateChange",function(c){return a._updateActiveDate(c)})("keyup",function(c){return a._handleCalendarBodyKeyup(c)})("keydown",function(c){return a._handleCalendarBodyKeydown(c)}),s()()),t&2&&(d(4),m("rows",a._years())("todayValue",a._todayYear())("startValue",a._selectedYear())("endValue",a._selectedYear())("numCols",4)("cellAspectRatio",4/7)("activeCell",a._getActiveCell()))},dependencies:[Se],encapsulation:2})}return n})();function mn(n,r,e,t,a){let i=n.getYear(r),c=n.getYear(e),D=pn(n,t,a);return Math.floor((i-D)/T)===Math.floor((c-D)/T)}function Fe(n,r,e,t){let a=n.getYear(r);return ni(a-pn(n,e,t),T)}function pn(n,r,e){let t=0;return e?t=n.getYear(e)-T+1:r&&(t=n.getYear(r)),t}function ni(n,r){return(n%r+r)%r}var dn=(()=>{class n{_changeDetectorRef=p(q);_dateFormats=p(ge,{optional:!0});_dateAdapter=p(E,{optional:!0});_dir=p(Qe,{optional:!0});_rerenderSubscription=Ae.EMPTY;_selectionKeyPressed=!1;get activeDate(){return this._activeDate}set activeDate(e){let t=this._activeDate,a=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))||this._dateAdapter.today();this._activeDate=this._dateAdapter.clampDate(a,this.minDate,this.maxDate),this._dateAdapter.getYear(t)!==this._dateAdapter.getYear(this._activeDate)&&this._init()}_activeDate;get selected(){return this._selected}set selected(e){e instanceof W?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e)),this._setSelectedMonth(e)}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;selectedChange=new C;monthSelected=new C;activeDateChange=new C;_matCalendarBody;_months=x([]);_yearLabel=x("");_todayMonth=x(null);_selectedMonth=x(null);constructor(){this._activeDate=this._dateAdapter.today()}ngAfterContentInit(){this._rerenderSubscription=this._dateAdapter.localeChanges.pipe(Le(null)).subscribe(()=>this._init())}ngOnDestroy(){this._rerenderSubscription.unsubscribe()}_monthSelected(e){let t=e.value,a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),t,1);this.monthSelected.emit(a);let i=this._getDateFromMonth(t);this.selectedChange.emit(i)}_updateActiveDate(e){let t=e.value,a=this._activeDate;this.activeDate=this._getDateFromMonth(t),this._dateAdapter.compareDate(a,this.activeDate)&&this.activeDateChange.emit(this.activeDate)}_handleCalendarBodyKeydown(e){let t=this._activeDate,a=this._isRtl();switch(e.keyCode){case 37:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?1:-1);break;case 39:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,a?-1:1);break;case 38:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-4);break;case 40:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,4);break;case 36:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,-this._dateAdapter.getMonth(this._activeDate));break;case 35:this.activeDate=this._dateAdapter.addCalendarMonths(this._activeDate,11-this._dateAdapter.getMonth(this._activeDate));break;case 33:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?-10:-1);break;case 34:this.activeDate=this._dateAdapter.addCalendarYears(this._activeDate,e.altKey?10:1);break;case 13:case 32:this._selectionKeyPressed=!0;break;default:return}this._dateAdapter.compareDate(t,this.activeDate)&&(this.activeDateChange.emit(this.activeDate),this._focusActiveCellAfterViewChecked()),e.preventDefault()}_handleCalendarBodyKeyup(e){(e.keyCode===32||e.keyCode===13)&&(this._selectionKeyPressed&&this._monthSelected({value:this._dateAdapter.getMonth(this._activeDate),event:e}),this._selectionKeyPressed=!1)}_init(){this._setSelectedMonth(this.selected),this._todayMonth.set(this._getMonthInCurrentYear(this._dateAdapter.today())),this._yearLabel.set(this._dateAdapter.getYearName(this.activeDate));let e=this._dateAdapter.getMonthNames("short");this._months.set([[0,1,2,3],[4,5,6,7],[8,9,10,11]].map(t=>t.map(a=>this._createCellForMonth(a,e[a])))),this._changeDetectorRef.markForCheck()}_focusActiveCell(){this._matCalendarBody._focusActiveCell()}_focusActiveCellAfterViewChecked(){this._matCalendarBody._scheduleFocusActiveCellAfterViewChecked()}_getMonthInCurrentYear(e){return e&&this._dateAdapter.getYear(e)==this._dateAdapter.getYear(this.activeDate)?this._dateAdapter.getMonth(e):null}_getDateFromMonth(e){let t=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),a=this._dateAdapter.getNumDaysInMonth(t);return this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,Math.min(this._dateAdapter.getDate(this.activeDate),a))}_createCellForMonth(e,t){let a=this._dateAdapter.createDate(this._dateAdapter.getYear(this.activeDate),e,1),i=this._dateAdapter.format(a,this._dateFormats.display.monthYearA11yLabel),c=this.dateClass?this.dateClass(a,"year"):void 0;return new Ve(e,t.toLocaleUpperCase(),i,this._shouldEnableMonth(e),c)}_shouldEnableMonth(e){let t=this._dateAdapter.getYear(this.activeDate);if(e==null||this._isYearAndMonthAfterMaxDate(t,e)||this._isYearAndMonthBeforeMinDate(t,e))return!1;if(!this.dateFilter)return!0;let a=this._dateAdapter.createDate(t,e,1);for(let i=a;this._dateAdapter.getMonth(i)==e;i=this._dateAdapter.addCalendarDays(i,1))if(this.dateFilter(i))return!0;return!1}_isYearAndMonthAfterMaxDate(e,t){if(this.maxDate){let a=this._dateAdapter.getYear(this.maxDate),i=this._dateAdapter.getMonth(this.maxDate);return e>a||e===a&&t>i}return!1}_isYearAndMonthBeforeMinDate(e,t){if(this.minDate){let a=this._dateAdapter.getYear(this.minDate),i=this._dateAdapter.getMonth(this.minDate);return e<a||e===a&&t<i}return!1}_isRtl(){return this._dir&&this._dir.value==="rtl"}_setSelectedMonth(e){e instanceof W?this._selectedMonth.set(this._getMonthInCurrentYear(e.start)||this._getMonthInCurrentYear(e.end)):this._selectedMonth.set(this._getMonthInCurrentYear(e))}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["mat-year-view"]],viewQuery:function(t,a){if(t&1&&te(Se,5),t&2){let i;L(i=B())&&(a._matCalendarBody=i.first)}},inputs:{activeDate:"activeDate",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass"},outputs:{selectedChange:"selectedChange",monthSelected:"monthSelected",activeDateChange:"activeDateChange"},exportAs:["matYearView"],decls:5,vars:9,consts:[["role","grid",1,"mat-calendar-table"],["aria-hidden","true",1,"mat-calendar-table-header"],["colspan","4",1,"mat-calendar-table-header-divider"],["mat-calendar-body","",3,"selectedValueChange","activeDateChange","keyup","keydown","label","rows","todayValue","startValue","endValue","labelMinRequiredCells","numCols","cellAspectRatio","activeCell"]],template:function(t,a){t&1&&(o(0,"table",0)(1,"thead",1)(2,"tr"),f(3,"th",2),s()(),o(4,"tbody",3),h("selectedValueChange",function(c){return a._monthSelected(c)})("activeDateChange",function(c){return a._updateActiveDate(c)})("keyup",function(c){return a._handleCalendarBodyKeyup(c)})("keydown",function(c){return a._handleCalendarBodyKeydown(c)}),s()()),t&2&&(d(4),m("label",a._yearLabel())("rows",a._months())("todayValue",a._todayMonth())("startValue",a._selectedMonth())("endValue",a._selectedMonth())("labelMinRequiredCells",2)("numCols",4)("cellAspectRatio",4/7)("activeCell",a._dateAdapter.getMonth(a.activeDate)))},dependencies:[Se],encapsulation:2})}return n})(),un=(()=>{class n{_intl=p(Oe);calendar=p(Tt);_dateAdapter=p(E,{optional:!0});_dateFormats=p(ge,{optional:!0});_periodButtonText;_periodButtonDescription;_periodButtonLabel;_prevButtonLabel;_nextButtonLabel;constructor(){p(me).load(Ue);let e=p(q);this._updateLabels(),this.calendar.stateChanges.subscribe(()=>{this._updateLabels(),e.markForCheck()})}get periodButtonText(){return this._periodButtonText}get periodButtonDescription(){return this._periodButtonDescription}get periodButtonLabel(){return this._periodButtonLabel}get prevButtonLabel(){return this._prevButtonLabel}get nextButtonLabel(){return this._nextButtonLabel}currentPeriodClicked(){this.calendar.currentView=this.calendar.currentView=="month"?"multi-year":"month"}previousClicked(){this.previousEnabled()&&(this.calendar.activeDate=this.calendar.currentView=="month"?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,-1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView=="year"?-1:-T))}nextClicked(){this.nextEnabled()&&(this.calendar.activeDate=this.calendar.currentView=="month"?this._dateAdapter.addCalendarMonths(this.calendar.activeDate,1):this._dateAdapter.addCalendarYears(this.calendar.activeDate,this.calendar.currentView=="year"?1:T))}previousEnabled(){return this.calendar.minDate?!this.calendar.minDate||!this._isSameView(this.calendar.activeDate,this.calendar.minDate):!0}nextEnabled(){return!this.calendar.maxDate||!this._isSameView(this.calendar.activeDate,this.calendar.maxDate)}_updateLabels(){let e=this.calendar,t=this._intl,a=this._dateAdapter;e.currentView==="month"?(this._periodButtonText=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonDescription=a.format(e.activeDate,this._dateFormats.display.monthYearLabel).toLocaleUpperCase(),this._periodButtonLabel=t.switchToMultiYearViewLabel,this._prevButtonLabel=t.prevMonthLabel,this._nextButtonLabel=t.nextMonthLabel):e.currentView==="year"?(this._periodButtonText=a.getYearName(e.activeDate),this._periodButtonDescription=a.getYearName(e.activeDate),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevYearLabel,this._nextButtonLabel=t.nextYearLabel):(this._periodButtonText=t.formatYearRange(...this._formatMinAndMaxYearLabels()),this._periodButtonDescription=t.formatYearRangeLabel(...this._formatMinAndMaxYearLabels()),this._periodButtonLabel=t.switchToMonthViewLabel,this._prevButtonLabel=t.prevMultiYearLabel,this._nextButtonLabel=t.nextMultiYearLabel)}_isSameView(e,t){return this.calendar.currentView=="month"?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t)&&this._dateAdapter.getMonth(e)==this._dateAdapter.getMonth(t):this.calendar.currentView=="year"?this._dateAdapter.getYear(e)==this._dateAdapter.getYear(t):mn(this._dateAdapter,e,t,this.calendar.minDate,this.calendar.maxDate)}_formatMinAndMaxYearLabels(){let t=this._dateAdapter.getYear(this.calendar.activeDate)-Fe(this._dateAdapter,this.calendar.activeDate,this.calendar.minDate,this.calendar.maxDate),a=t+T-1,i=this._dateAdapter.getYearName(this._dateAdapter.createDate(t,0,1)),c=this._dateAdapter.getYearName(this._dateAdapter.createDate(a,0,1));return[i,c]}_periodButtonLabelId=p(pe).getId("mat-calendar-period-label-");static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["mat-calendar-header"]],exportAs:["matCalendarHeader"],ngContentSelectors:Hn,decls:17,vars:13,consts:[[1,"mat-calendar-header"],[1,"mat-calendar-controls"],["aria-live","polite",1,"cdk-visually-hidden",3,"id"],["matButton","","type","button",1,"mat-calendar-period-button",3,"click"],["aria-hidden","true"],["viewBox","0 0 10 5","focusable","false","aria-hidden","true",1,"mat-calendar-arrow"],["points","0,0 5,5 10,0"],[1,"mat-calendar-spacer"],["matIconButton","","type","button","disabledInteractive","",1,"mat-calendar-previous-button",3,"click","disabled","matTooltip"],["viewBox","0 0 24 24","focusable","false","aria-hidden","true"],["d","M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"],["matIconButton","","type","button","disabledInteractive","",1,"mat-calendar-next-button",3,"click","disabled","matTooltip"],["d","M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"]],template:function(t,a){t&1&&(ve(),o(0,"div",0)(1,"div",1)(2,"span",2),l(3),s(),o(4,"button",3),h("click",function(){return a.currentPeriodClicked()}),o(5,"span",4),l(6),s(),I(),o(7,"svg",5),f(8,"polygon",6),s()(),Ee(),f(9,"div",7),ye(10),o(11,"button",8),h("click",function(){return a.previousClicked()}),I(),o(12,"svg",9),f(13,"path",10),s()(),Ee(),o(14,"button",11),h("click",function(){return a.nextClicked()}),I(),o(15,"svg",9),f(16,"path",12),s()()()()),t&2&&(d(2),m("id",a._periodButtonLabelId),d(),g(a.periodButtonDescription),d(),M("aria-label",a.periodButtonLabel)("aria-describedby",a._periodButtonLabelId),d(2),g(a.periodButtonText),d(),S("mat-calendar-invert",a.calendar.currentView!=="month"),d(4),m("disabled",!a.previousEnabled())("matTooltip",a.prevButtonLabel),M("aria-label",a.prevButtonLabel),d(3),m("disabled",!a.nextEnabled())("matTooltip",a.nextButtonLabel),M("aria-label",a.nextButtonLabel))},dependencies:[he,ue,se],encapsulation:2})}return n})(),Tt=(()=>{class n{_dateAdapter=p(E,{optional:!0});_dateFormats=p(ge,{optional:!0});_changeDetectorRef=p(q);_elementRef=p(_e);headerComponent;_calendarHeaderPortal;_intlChanges;_moveFocusOnNextTick=!1;get startAt(){return this._startAt}set startAt(e){this._startAt=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_startAt=null;startView="month";get selected(){return this._selected}set selected(e){e instanceof W?this._selected=e:this._selected=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_selected=null;get minDate(){return this._minDate}set minDate(e){this._minDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_minDate=null;get maxDate(){return this._maxDate}set maxDate(e){this._maxDate=this._dateAdapter.getValidDateOrNull(this._dateAdapter.deserialize(e))}_maxDate=null;dateFilter;dateClass;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;selectedChange=new C;yearSelected=new C;monthSelected=new C;viewChanged=new C(!0);_userSelection=new C;_userDragDrop=new C;monthView;yearView;multiYearView;get activeDate(){return this._clampedActiveDate}set activeDate(e){this._clampedActiveDate=this._dateAdapter.clampDate(e,this.minDate,this.maxDate),this.stateChanges.next(),this._changeDetectorRef.markForCheck()}_clampedActiveDate;get currentView(){return this._currentView}set currentView(e){let t=this._currentView!==e?e:null;this._currentView=e,this._moveFocusOnNextTick=!0,this._changeDetectorRef.markForCheck(),t&&(this.stateChanges.next(),this.viewChanged.emit(t))}_currentView;_activeDrag=null;stateChanges=new Z;constructor(){this._intlChanges=p(Oe).changes.subscribe(()=>{this._changeDetectorRef.markForCheck(),this.stateChanges.next()})}ngAfterContentInit(){this._calendarHeaderPortal=new Ma(this.headerComponent||un),this.activeDate=this.startAt||this._dateAdapter.today(),this._currentView=this.startView}ngAfterViewChecked(){this._moveFocusOnNextTick&&(this._moveFocusOnNextTick=!1,this.focusActiveCell())}ngOnDestroy(){this._intlChanges.unsubscribe(),this.stateChanges.complete()}ngOnChanges(e){let t=e.minDate&&!this._dateAdapter.sameDate(e.minDate.previousValue,e.minDate.currentValue)?e.minDate:void 0,a=e.maxDate&&!this._dateAdapter.sameDate(e.maxDate.previousValue,e.maxDate.currentValue)?e.maxDate:void 0,i=t||a||e.dateFilter;if(i&&!i.firstChange){let c=this._getCurrentViewComponent();c&&(this._elementRef.nativeElement.contains(_a())&&(this._moveFocusOnNextTick=!0),this._changeDetectorRef.detectChanges(),c._init())}this.stateChanges.next()}focusActiveCell(){this._getCurrentViewComponent()?._focusActiveCell(!1)}updateTodaysDate(){this._getCurrentViewComponent()?._init()}_dateSelected(e){let t=e.value;(this.selected instanceof W||t&&!this._dateAdapter.sameDate(t,this.selected))&&this.selectedChange.emit(t),this._userSelection.emit(e)}_yearSelectedInMultiYearView(e){this.yearSelected.emit(e)}_monthSelectedInYearView(e){this.monthSelected.emit(e)}_goToDateInView(e,t){this.activeDate=e,this.currentView=t}_dragStarted(e){this._activeDrag=e}_dragEnded(e){this._activeDrag&&(e.value&&this._userDragDrop.emit(e),this._activeDrag=null)}_getCurrentViewComponent(){return this.monthView||this.yearView||this.multiYearView}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["mat-calendar"]],viewQuery:function(t,a){if(t&1&&te(on,5)(dn,5)(sn,5),t&2){let i;L(i=B())&&(a.monthView=i.first),L(i=B())&&(a.yearView=i.first),L(i=B())&&(a.multiYearView=i.first)}},hostAttrs:[1,"mat-calendar"],inputs:{headerComponent:"headerComponent",startAt:"startAt",startView:"startView",selected:"selected",minDate:"minDate",maxDate:"maxDate",dateFilter:"dateFilter",dateClass:"dateClass",comparisonStart:"comparisonStart",comparisonEnd:"comparisonEnd",startDateAccessibleName:"startDateAccessibleName",endDateAccessibleName:"endDateAccessibleName"},outputs:{selectedChange:"selectedChange",yearSelected:"yearSelected",monthSelected:"monthSelected",viewChanged:"viewChanged",_userSelection:"_userSelection",_userDragDrop:"_userDragDrop"},exportAs:["matCalendar"],features:[Ye([ti]),ne],decls:5,vars:2,consts:[[3,"cdkPortalOutlet"],["cdkMonitorSubtreeFocus","","tabindex","-1",1,"mat-calendar-content"],[3,"activeDate","selected","dateFilter","maxDate","minDate","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName","activeDrag"],[3,"activeDate","selected","dateFilter","maxDate","minDate","dateClass"],[3,"activeDateChange","_userSelection","dragStarted","dragEnded","activeDate","selected","dateFilter","maxDate","minDate","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName","activeDrag"],[3,"activeDateChange","monthSelected","selectedChange","activeDate","selected","dateFilter","maxDate","minDate","dateClass"],[3,"activeDateChange","yearSelected","selectedChange","activeDate","selected","dateFilter","maxDate","minDate","dateClass"]],template:function(t,a){if(t&1&&(b(0,jn,0,0,"ng-template",0),o(1,"div",1),O(2,qn,1,11,"mat-month-view",2)(3,Wn,1,6,"mat-year-view",3)(4,$n,1,6,"mat-multi-year-view",3),s()),t&2){let i;m("cdkPortalOutlet",a._calendarHeaderPortal),d(2),A((i=a.currentView)==="month"?2:i==="year"?3:i==="multi-year"?4:-1)}},dependencies:[xt,va,on,dn,sn],styles:[`.mat-calendar {
  display: block;
  line-height: normal;
  font-family: var(--mat-datepicker-calendar-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-datepicker-calendar-text-size, var(--mat-sys-body-medium-size));
}

.mat-calendar-header {
  padding: 8px 8px 0 8px;
}

.mat-calendar-content {
  padding: 0 8px 8px 8px;
  outline: none;
}

.mat-calendar-controls {
  display: flex;
  align-items: center;
  margin: 5% calc(4.7142857143% - 16px);
}

.mat-calendar-spacer {
  flex: 1 1 auto;
}

.mat-calendar-period-button {
  min-width: 0;
  margin: 0 8px;
  font-size: var(--mat-datepicker-calendar-period-button-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-datepicker-calendar-period-button-text-weight, var(--mat-sys-title-small-weight));
  --mat-button-text-label-text-color: var(--mat-datepicker-calendar-period-button-text-color, var(--mat-sys-on-surface-variant));
}

.mat-calendar-arrow {
  display: inline-block;
  width: 10px;
  height: 5px;
  margin: 0 0 0 5px;
  vertical-align: middle;
  fill: var(--mat-datepicker-calendar-period-button-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-calendar-arrow.mat-calendar-invert {
  transform: rotate(180deg);
}
[dir=rtl] .mat-calendar-arrow {
  margin: 0 5px 0 0;
}
@media (forced-colors: active) {
  .mat-calendar-arrow {
    fill: CanvasText;
  }
}

.mat-datepicker-content .mat-calendar-previous-button:not(.mat-mdc-button-disabled),
.mat-datepicker-content .mat-calendar-next-button:not(.mat-mdc-button-disabled) {
  color: var(--mat-datepicker-calendar-navigation-button-icon-color, var(--mat-sys-on-surface-variant));
}
[dir=rtl] .mat-calendar-previous-button,
[dir=rtl] .mat-calendar-next-button {
  transform: rotate(180deg);
}

.mat-calendar-table {
  border-spacing: 0;
  border-collapse: collapse;
  width: 100%;
}

.mat-calendar-table-header th {
  text-align: center;
  padding: 0 0 8px 0;
  color: var(--mat-datepicker-calendar-header-text-color, var(--mat-sys-on-surface-variant));
  font-size: var(--mat-datepicker-calendar-header-text-size, var(--mat-sys-title-small-size));
  font-weight: var(--mat-datepicker-calendar-header-text-weight, var(--mat-sys-title-small-weight));
}

.mat-calendar-table-header-divider {
  position: relative;
  height: 1px;
}
.mat-calendar-table-header-divider::after {
  content: "";
  position: absolute;
  top: 0;
  left: -8px;
  right: -8px;
  height: 1px;
  background: var(--mat-datepicker-calendar-header-divider-color, transparent);
}

.mat-calendar-body-cell-content::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-calendar-body-cell:focus-visible .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})}return n})();var ii=(()=>{class n{_elementRef=p(_e);_animationsDisabled=Ze();_changeDetectorRef=p(q);_globalModel=p(lt);_dateAdapter=p(E);_ngZone=p(vt);_rangeSelectionStrategy=p(cn,{optional:!0});_stateChanges;_model;_eventCleanups;_animationFallback;_calendar;color;datepicker;comparisonStart=null;comparisonEnd=null;startDateAccessibleName=null;endDateAccessibleName=null;_isAbove=!1;_animationDone=new Z;_isAnimating=!1;_closeButtonText;_closeButtonFocused=!1;_actionsPortal=null;_dialogLabelId=null;constructor(){if(p(me).load(Ue),this._closeButtonText=p(Oe).closeCalendarLabel,!this._animationsDisabled){let e=this._elementRef.nativeElement,t=p(yt);this._eventCleanups=this._ngZone.runOutsideAngular(()=>[t.listen(e,"animationstart",this._handleAnimationEvent),t.listen(e,"animationend",this._handleAnimationEvent),t.listen(e,"animationcancel",this._handleAnimationEvent)])}}ngAfterViewInit(){this._stateChanges=this.datepicker.stateChanges.subscribe(()=>{this._changeDetectorRef.markForCheck()}),this._calendar.focusActiveCell()}ngOnDestroy(){clearTimeout(this._animationFallback),this._eventCleanups?.forEach(e=>e()),this._stateChanges?.unsubscribe(),this._animationDone.complete()}_handleUserSelection(e){let t=this._model.selection,a=e.value,i=t instanceof W;if(i&&this._rangeSelectionStrategy){let c=this._rangeSelectionStrategy.selectionFinished(a,t,e.event);this._model.updateSelection(c,this)}else a&&(i||!this._dateAdapter.sameDate(a,t))&&this._model.add(a);(!this._model||this._model.isComplete())&&!this._actionsPortal&&this.datepicker.close()}_handleUserDragDrop(e){this._model.updateSelection(e.value,this)}_startExitAnimation(){this._elementRef.nativeElement.classList.add("mat-datepicker-content-exit"),this._animationsDisabled?this._animationDone.next():(clearTimeout(this._animationFallback),this._animationFallback=setTimeout(()=>{this._isAnimating||this._animationDone.next()},200))}_handleAnimationEvent=e=>{let t=this._elementRef.nativeElement;e.target!==t||!e.animationName.startsWith("_mat-datepicker-content")||(clearTimeout(this._animationFallback),this._isAnimating=e.type==="animationstart",t.classList.toggle("mat-datepicker-content-animating",this._isAnimating),this._isAnimating||this._animationDone.next())};_getSelected(){return this._model.selection}_applyPendingSelection(){this._model!==this._globalModel&&this._globalModel.updateSelection(this._model.selection,this)}_assignActions(e,t){this._model=e?this._globalModel.clone():this._globalModel,this._actionsPortal=e,t&&this._changeDetectorRef.detectChanges()}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["mat-datepicker-content"]],viewQuery:function(t,a){if(t&1&&te(Tt,5),t&2){let i;L(i=B())&&(a._calendar=i.first)}},hostAttrs:[1,"mat-datepicker-content"],hostVars:6,hostBindings:function(t,a){t&2&&(Ce(a.color?"mat-"+a.color:""),S("mat-datepicker-content-touch",a.datepicker.touchUi)("mat-datepicker-content-animations-enabled",!a._animationsDisabled))},inputs:{color:"color"},exportAs:["matDatepickerContent"],decls:5,vars:26,consts:[["cdkTrapFocus","","role","dialog",1,"mat-datepicker-content-container"],[3,"yearSelected","monthSelected","viewChanged","_userSelection","_userDragDrop","id","startAt","startView","minDate","maxDate","dateFilter","headerComponent","selected","dateClass","comparisonStart","comparisonEnd","startDateAccessibleName","endDateAccessibleName"],[3,"cdkPortalOutlet"],["type","button","matButton","elevated",1,"mat-datepicker-close-button",3,"focus","blur","click","color"]],template:function(t,a){t&1&&(o(0,"div",0)(1,"mat-calendar",1),h("yearSelected",function(c){return a.datepicker._selectYear(c)})("monthSelected",function(c){return a.datepicker._selectMonth(c)})("viewChanged",function(c){return a.datepicker._viewChanged(c)})("_userSelection",function(c){return a._handleUserSelection(c)})("_userDragDrop",function(c){return a._handleUserDragDrop(c)}),s(),b(2,Kn,0,0,"ng-template",2),o(3,"button",3),h("focus",function(){return a._closeButtonFocused=!0})("blur",function(){return a._closeButtonFocused=!1})("click",function(){return a.datepicker.close()}),l(4),s()()),t&2&&(S("mat-datepicker-content-container-with-custom-header",a.datepicker.calendarHeaderComponent)("mat-datepicker-content-container-with-actions",a._actionsPortal),M("aria-modal",!0)("aria-labelledby",a._dialogLabelId??void 0),d(),Ce(a.datepicker.panelClass),m("id",a.datepicker.id)("startAt",a.datepicker.startAt)("startView",a.datepicker.startView)("minDate",a.datepicker._getMinDate())("maxDate",a.datepicker._getMaxDate())("dateFilter",a.datepicker._getDateFilter())("headerComponent",a.datepicker.calendarHeaderComponent)("selected",a._getSelected())("dateClass",a.datepicker.dateClass)("comparisonStart",a.comparisonStart)("comparisonEnd",a.comparisonEnd)("startDateAccessibleName",a.startDateAccessibleName)("endDateAccessibleName",a.endDateAccessibleName),d(),m("cdkPortalOutlet",a._actionsPortal),d(),S("cdk-visually-hidden",!a._closeButtonFocused),m("color",a.color||"primary"),d(),g(a._closeButtonText))},dependencies:[ya,Tt,xt,he],styles:[`@keyframes _mat-datepicker-content-dropdown-enter {
  from {
    opacity: 0;
    transform: scaleY(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-dialog-enter {
  from {
    opacity: 0;
    transform: scale(0.8);
  }
  to {
    opacity: 1;
    transform: none;
  }
}
@keyframes _mat-datepicker-content-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-datepicker-content {
  display: block;
  background-color: var(--mat-datepicker-calendar-container-background-color, var(--mat-sys-surface-container-high));
  color: var(--mat-datepicker-calendar-container-text-color, var(--mat-sys-on-surface));
  box-shadow: var(--mat-datepicker-calendar-container-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--mat-datepicker-calendar-container-shape, var(--mat-sys-corner-large));
}
.mat-datepicker-content.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dropdown-enter 120ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content .mat-calendar {
  width: 296px;
  height: 354px;
}
.mat-datepicker-content .mat-datepicker-content-container-with-custom-header .mat-calendar {
  height: auto;
}
.mat-datepicker-content .mat-datepicker-close-button {
  position: absolute;
  top: 100%;
  left: 0;
  margin-top: 8px;
}
.mat-datepicker-content-animating .mat-datepicker-content .mat-datepicker-close-button {
  display: none;
}

.mat-datepicker-content-container {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.mat-datepicker-content-touch {
  display: block;
  max-height: 80vh;
  box-shadow: var(--mat-datepicker-calendar-container-touch-elevation-shadow, 0px 0px 0px 0px rgba(0, 0, 0, 0.2), 0px 0px 0px 0px rgba(0, 0, 0, 0.14), 0px 0px 0px 0px rgba(0, 0, 0, 0.12));
  border-radius: var(--mat-datepicker-calendar-container-touch-shape, var(--mat-sys-corner-extra-large));
  position: relative;
  overflow: visible;
  min-height: fit-content;
}
.mat-datepicker-content-touch.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-dialog-enter 150ms cubic-bezier(0, 0, 0.2, 1);
}
.mat-datepicker-content-touch .mat-datepicker-content-container {
  min-height: 312px;
  max-height: 788px;
  min-width: 250px;
  max-width: 750px;
}
.mat-datepicker-content-touch .mat-calendar {
  width: 100%;
  height: auto;
}

.mat-datepicker-content-exit.mat-datepicker-content-animations-enabled {
  animation: _mat-datepicker-content-exit 100ms linear;
}

@media all and (orientation: landscape) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 64vh;
    height: 80vh;
  }
}
@media all and (orientation: portrait) {
  .mat-datepicker-content-touch .mat-datepicker-content-container {
    width: 80vw;
    height: 100vw;
  }
  .mat-datepicker-content-touch .mat-datepicker-content-container-with-actions {
    height: 115vw;
  }
}
`],encapsulation:2})}return n})();var ri=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275dir=Ct({type:n,selectors:[["","matDatepickerToggleIcon",""]]})}return n})(),oi=(()=>{class n{_intl=p(Oe);_changeDetectorRef=p(q);_stateChanges=Ae.EMPTY;datepicker;tabIndex=null;ariaLabel;get disabled(){return this._disabled===void 0&&this.datepicker?this.datepicker.disabled:!!this._disabled}set disabled(e){this._disabled=e}_disabled;disableRipple=!1;_customIcon;_button;constructor(){let e=p(new je("tabindex"),{optional:!0}),t=Number(e);this.tabIndex=t||t===0?t:null}ngOnChanges(e){e.datepicker&&this._watchStateChanges()}ngOnDestroy(){this._stateChanges.unsubscribe()}ngAfterContentInit(){this._watchStateChanges()}_open(e){this.datepicker&&!this.disabled&&(this.datepicker.open(),e.stopPropagation())}_watchStateChanges(){let e=this.datepicker?this.datepicker.stateChanges:Ne(),t=this.datepicker&&this.datepicker.datepickerInput?this.datepicker.datepickerInput.stateChanges:Ne(),a=this.datepicker?_t(this.datepicker.openedStream,this.datepicker.closedStream):Ne();this._stateChanges.unsubscribe(),this._stateChanges=_t(this._intl.changes,e,t,a).subscribe(()=>this._changeDetectorRef.markForCheck())}static \u0275fac=function(t){return new(t||n)};static \u0275cmp=w({type:n,selectors:[["mat-datepicker-toggle"]],contentQueries:function(t,a,i){if(t&1&&ea(i,ri,5),t&2){let c;L(c=B())&&(a._customIcon=c.first)}},viewQuery:function(t,a){if(t&1&&te(Gn,5),t&2){let i;L(i=B())&&(a._button=i.first)}},hostAttrs:[1,"mat-datepicker-toggle"],hostVars:8,hostBindings:function(t,a){t&1&&h("click",function(c){return a._open(c)}),t&2&&(M("tabindex",null)("data-mat-calendar",a.datepicker?a.datepicker.id:null),S("mat-datepicker-toggle-active",a.datepicker&&a.datepicker.opened)("mat-accent",a.datepicker&&a.datepicker.color==="accent")("mat-warn",a.datepicker&&a.datepicker.color==="warn"))},inputs:{datepicker:[0,"for","datepicker"],tabIndex:"tabIndex",ariaLabel:[0,"aria-label","ariaLabel"],disabled:[2,"disabled","disabled",V],disableRipple:"disableRipple"},exportAs:["matDatepickerToggle"],features:[ne],ngContentSelectors:Qn,decls:4,vars:7,consts:[["button",""],["matIconButton","","type","button",3,"tabIndex","disabled","disableRipple"],["viewBox","0 0 24 24","width","24px","height","24px","fill","currentColor","focusable","false","aria-hidden","true",1,"mat-datepicker-toggle-default-icon"],["d","M19 3h-1V1h-2v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V8h14v11zM7 10h5v5H7z"]],template:function(t,a){t&1&&(ve(Un),o(0,"button",1,0),O(2,Zn,2,0,":svg:svg",2),ye(3),s()),t&2&&(m("tabIndex",a.disabled?-1:a.tabIndex)("disabled",a.disabled)("disableRipple",a.disableRipple),M("aria-haspopup",a.datepicker?"dialog":null)("aria-label",a.ariaLabel||a._intl.openCalendarLabel)("aria-expanded",a.datepicker?a.datepicker.opened:null),d(2),A(a._customIcon?-1:2))},dependencies:[ue],styles:[`.mat-datepicker-toggle {
  pointer-events: auto;
  color: var(--mat-datepicker-toggle-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-datepicker-toggle button {
  color: inherit;
}

.mat-datepicker-toggle-active {
  color: var(--mat-datepicker-toggle-active-state-icon-color, var(--mat-sys-primary));
}

@media (forced-colors: active) {
  .mat-datepicker-toggle-default-icon {
    color: CanvasText;
  }
}
`],encapsulation:2})}return n})();var hn=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=N({type:n});static \u0275inj=R({providers:[Oe],imports:[Je,ka,Ca,xa,ii,oi,un,we,wa]})}return n})();var si=/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|(?:(?:\+|-)\d{2}:\d{2}))?)?$/,di=/^(\d?\d)[:.](\d?\d)(?:[:.](\d?\d))?\s*(AM|PM)?$/i;function qt(n,r){let e=Array(n);for(let t=0;t<n;t++)e[t]=r(t);return e}var li=(()=>{class n extends E{_matDateLocale=p(St,{optional:!0});constructor(){super();let e=p(St,{optional:!0});e!==void 0&&(this._matDateLocale=e),super.setLocale(this._matDateLocale)}getYear(e){return e.getFullYear()}getMonth(e){return e.getMonth()}getDate(e){return e.getDate()}getDayOfWeek(e){return e.getDay()}getMonthNames(e){let t=new Intl.DateTimeFormat(this.locale,{month:e,timeZone:"utc"});return qt(12,a=>this._format(t,new Date(2017,a,1)))}getDateNames(){let e=new Intl.DateTimeFormat(this.locale,{day:"numeric",timeZone:"utc"});return qt(31,t=>this._format(e,new Date(2017,0,t+1)))}getDayOfWeekNames(e){let t=new Intl.DateTimeFormat(this.locale,{weekday:e,timeZone:"utc"});return qt(7,a=>this._format(t,new Date(2017,0,a+1)))}getYearName(e){let t=new Intl.DateTimeFormat(this.locale,{year:"numeric",timeZone:"utc"});return this._format(t,e)}getFirstDayOfWeek(){if(typeof Intl<"u"&&Intl.Locale){let e=new Intl.Locale(this.locale),t=(e.getWeekInfo?.()||e.weekInfo)?.firstDay??0;return t===7?0:t}return 0}getNumDaysInMonth(e){return this.getDate(this._createDateWithOverflow(this.getYear(e),this.getMonth(e)+1,0))}clone(e){return new Date(e.getTime())}createDate(e,t,a){let i=this._createDateWithOverflow(e,t,a);return i.getMonth()!=t,i}today(){return new Date}parse(e,t){return typeof e=="number"?new Date(e):e?new Date(Date.parse(e)):null}format(e,t){if(!this.isValid(e))throw Error("NativeDateAdapter: Cannot format invalid date.");let a=new Intl.DateTimeFormat(this.locale,Re(Q({},t),{timeZone:"utc"}));return this._format(a,e)}addCalendarYears(e,t){return this.addCalendarMonths(e,t*12)}addCalendarMonths(e,t){let a=this._createDateWithOverflow(this.getYear(e),this.getMonth(e)+t,this.getDate(e));return this.getMonth(a)!=((this.getMonth(e)+t)%12+12)%12&&(a=this._createDateWithOverflow(this.getYear(a),this.getMonth(a),0)),a}addCalendarDays(e,t){return this._createDateWithOverflow(this.getYear(e),this.getMonth(e),this.getDate(e)+t)}toIso8601(e){return[e.getUTCFullYear(),this._2digit(e.getUTCMonth()+1),this._2digit(e.getUTCDate())].join("-")}deserialize(e){if(typeof e=="string"){if(!e)return null;if(si.test(e)){let t=new Date(e);if(this.isValid(t))return t}}return super.deserialize(e)}isDateInstance(e){return e instanceof Date}isValid(e){return!isNaN(e.getTime())}invalid(){return new Date(NaN)}setTime(e,t,a,i){let c=this.clone(e);return c.setHours(t,a,i,0),c}getHours(e){return e.getHours()}getMinutes(e){return e.getMinutes()}getSeconds(e){return e.getSeconds()}parseTime(e,t){if(typeof e!="string")return e instanceof Date?new Date(e.getTime()):null;let a=e.trim();if(a.length===0)return null;let i=this._parseTimeString(a);if(i===null){let c=a.replace(/[^0-9:(AM|PM)]/gi,"").trim();c.length>0&&(i=this._parseTimeString(c))}return i||this.invalid()}addSeconds(e,t){return new Date(e.getTime()+t*1e3)}_createDateWithOverflow(e,t,a){let i=new Date;return i.setFullYear(e,t,a),i.setHours(0,0,0,0),i}_2digit(e){return("00"+e).slice(-2)}_format(e,t){let a=new Date;return a.setUTCFullYear(t.getFullYear(),t.getMonth(),t.getDate()),a.setUTCHours(t.getHours(),t.getMinutes(),t.getSeconds(),t.getMilliseconds()),e.format(a)}_parseTimeString(e){let t=e.toUpperCase().match(di);if(t){let a=parseInt(t[1]),i=parseInt(t[2]),c=t[3]==null?void 0:parseInt(t[3]),D=t[4];if(a===12?a=D==="AM"?0:a:D==="PM"&&(a+=12),Wt(a,0,23)&&Wt(i,0,59)&&(c==null||Wt(c,0,59)))return this.setTime(this.today(),a,i,c||0)}return null}static \u0275fac=function(t){return new(t||n)};static \u0275prov=de({token:n,factory:n.\u0275fac,autoProvided:!1})}return n})();function Wt(n,r,e){return!isNaN(n)&&n>=r&&n<=e}var ci={parse:{dateInput:null,timeInput:null},display:{dateInput:{year:"numeric",month:"numeric",day:"numeric"},timeInput:{hour:"numeric",minute:"numeric"},monthYearLabel:{year:"numeric",month:"short"},dateA11yLabel:{year:"numeric",month:"long",day:"numeric"},monthYearA11yLabel:{year:"numeric",month:"long"},timeOptionLabel:{hour:"numeric",minute:"numeric"}}};var gn=(()=>{class n{static \u0275fac=function(t){return new(t||n)};static \u0275mod=N({type:n});static \u0275inj=R({providers:[mi()]})}return n})();function mi(n=ci){return[{provide:E,useClass:li},{provide:ge,useValue:n}]}var pi=(n,r,e)=>({completed:n,pending:r,preparing:e});function ui(n,r){if(n&1&&(o(0,"div",9)(1,"div",10),l(2),s(),o(3,"div")(4,"h2"),l(5),s(),o(6,"p"),l(7),s()()()),n&2){let e=r.$implicit;z("border-left","6px solid "+e.color),d(2),g(e.icon),d(3),g(e.value),d(2),g(e.title)}}function hi(n,r){if(n&1&&(o(0,"tr")(1,"td"),l(2),s(),o(3,"td"),l(4),s(),o(5,"td"),l(6),s(),o(7,"td")(8,"span",11),l(9),s()()()),n&2){let e=r.$implicit;d(2),g(e.id),d(2),g(e.customer),d(2),g(e.amount),d(2),m("ngClass",ta(5,pi,e.status==="Completed",e.status==="Pending",e.status==="Preparing")),d(),_(" ",e.status," ")}}var Te=class n{stats=[{title:"Total Orders",value:248,icon:"\u{1F6D2}",color:"#4CAF50"},{title:"Revenue",value:"\u20B945,600",icon:"\u{1F4B0}",color:"#2196F3"},{title:"Customers",value:156,icon:"\u{1F465}",color:"#FF9800"},{title:"Active Tables",value:18,icon:"\u{1F37D}\uFE0F",color:"#9C27B0"}];recentOrders=[{id:"#1001",customer:"Rahul Sharma",amount:"\u20B9850",status:"Completed"},{id:"#1002",customer:"Priya Patel",amount:"\u20B9420",status:"Pending"},{id:"#1003",customer:"Amit Shah",amount:"\u20B91290",status:"Preparing"},{id:"#1004",customer:"Neha Verma",amount:"\u20B9670",status:"Completed"}];static \u0275fac=function(e){return new(e||n)};static \u0275cmp=w({type:n,selectors:[["app-admin-dashboard"]],decls:57,vars:2,consts:[[1,"dashboard-container"],[1,"header"],[1,"stats-grid"],["class","stat-card",3,"border-left",4,"ngFor","ngForOf"],[1,"quick-actions"],[1,"content-grid"],[1,"card"],[4,"ngFor","ngForOf"],[1,"dish"],[1,"stat-card"],[1,"icon"],[3,"ngClass"]],template:function(e,t){e&1&&(o(0,"div",0)(1,"div",1)(2,"h1"),l(3,"\u{1F374} Restaurant Admin Dashboard"),s(),o(4,"p"),l(5,"Welcome Back, Admin"),s()(),o(6,"div",2),b(7,ui,8,5,"div",3),s(),o(8,"div",4)(9,"button"),l(10,"Add Food Item"),s(),o(11,"button"),l(12,"Manage Orders"),s(),o(13,"button"),l(14,"View Customers"),s(),o(15,"button"),l(16,"Generate Report"),s()(),o(17,"div",5)(18,"div",6)(19,"h2"),l(20,"Recent Orders"),s(),o(21,"table")(22,"thead")(23,"tr")(24,"th"),l(25,"Order ID"),s(),o(26,"th"),l(27,"Customer"),s(),o(28,"th"),l(29,"Amount"),s(),o(30,"th"),l(31,"Status"),s()()(),o(32,"tbody"),b(33,hi,10,9,"tr",7),s()()(),o(34,"div",6)(35,"h2"),l(36,"\u{1F525} Popular Dishes"),s(),o(37,"div",8)(38,"span"),l(39,"Pizza"),s(),o(40,"span"),l(41,"120 Orders"),s()(),o(42,"div",8)(43,"span"),l(44,"Burger"),s(),o(45,"span"),l(46,"95 Orders"),s()(),o(47,"div",8)(48,"span"),l(49,"Pasta"),s(),o(50,"span"),l(51,"80 Orders"),s()(),o(52,"div",8)(53,"span"),l(54,"Sandwich"),s(),o(55,"span"),l(56,"65 Orders"),s()()()()()),e&2&&(d(7),m("ngForOf",t.stats),d(26),m("ngForOf",t.recentOrders))},dependencies:[Pe,na,oe],styles:["*[_ngcontent-%COMP%]{margin:0;padding:0;box-sizing:border-box}.dashboard-container[_ngcontent-%COMP%]{padding:25px;background:#f5f7fb;min-height:100vh;font-family:Arial,sans-serif}.header[_ngcontent-%COMP%]{margin-bottom:25px}.header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{color:#222;margin-bottom:5px}.header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#777}.stats-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;margin-bottom:25px}.stat-card[_ngcontent-%COMP%]{background:#fff;padding:20px;border-radius:15px;display:flex;gap:15px;align-items:center;box-shadow:0 3px 10px #00000014;transition:.3s}.stat-card[_ngcontent-%COMP%]:hover{transform:translateY(-5px)}.icon[_ngcontent-%COMP%]{font-size:35px}.stat-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{color:#222}.stat-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#666}.quick-actions[_ngcontent-%COMP%]{display:flex;flex-wrap:wrap;gap:15px;margin-bottom:25px}.quick-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{padding:12px 20px;border:none;border-radius:10px;background:#ff5722;color:#fff;cursor:pointer;font-weight:700;transition:.3s}.quick-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{background:#e64a19}.content-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:2fr 1fr;gap:20px}.card[_ngcontent-%COMP%]{background:#fff;padding:20px;border-radius:15px;box-shadow:0 3px 10px #00000014}.card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin-bottom:15px;color:#333}table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse}table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:12px;text-align:left}table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{background:#f4f4f4}table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(2n){background:#fafafa}.completed[_ngcontent-%COMP%]{color:green;font-weight:700}.pending[_ngcontent-%COMP%]{color:orange;font-weight:700}.preparing[_ngcontent-%COMP%]{color:#1e90ff;font-weight:700}.dish[_ngcontent-%COMP%]{display:flex;justify-content:space-between;padding:12px 0;border-bottom:1px solid #eee}@media(max-width:900px){.content-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}}"]})};function yi(n,r){if(n&1){let e=k();o(0,"div",9)(1,"h2"),l(2),s(),o(3,"form",10),h("ngSubmit",function(){v(e);let a=u();return y(a.saveFood())}),o(4,"div",11)(5,"mat-form-field",12)(6,"mat-label"),l(7,"Food Name"),s(),f(8,"input",13),P(),o(9,"mat-error"),l(10,"Name is required"),s()(),o(11,"mat-form-field",12)(12,"mat-label"),l(13,"Cuisine"),s(),f(14,"input",14),P(),s()(),o(15,"div",11)(16,"mat-form-field",12)(17,"mat-label"),l(18,"Category"),s(),o(19,"mat-select",15)(20,"mat-option",16),l(21,"Breakfast"),s(),o(22,"mat-option",17),l(23,"Lunch"),s(),o(24,"mat-option",18),l(25,"Dinner"),s(),o(26,"mat-option",19),l(27,"Snack"),s(),o(28,"mat-option",20),l(29,"Dessert"),s(),o(30,"mat-option",21),l(31,"Beverage"),s()(),P(),s(),o(32,"mat-form-field",22)(33,"mat-label"),l(34,"Price (\u20B9)"),s(),f(35,"input",23),P(),s(),o(36,"mat-form-field",22)(37,"mat-label"),l(38,"Prep Time (min)"),s(),f(39,"input",24),P(),s()(),o(40,"mat-form-field",25)(41,"mat-label"),l(42,"Description"),s(),f(43,"textarea",26),P(),l(44,"> "),s(),o(45,"mat-form-field",25)(46,"mat-label"),l(47,"Image URL"),s(),f(48,"input",27),P(),s(),o(49,"div",28)(50,"button",29),l(51),s(),o(52,"button",30),h("click",function(){v(e);let a=u();return y(a.showForm=!1)}),l(53,"Cancel"),s()()()()}if(n&2){let e=u();d(2),g(e.editingFood?"Edit Food":"Add New Food"),d(),m("formGroup",e.foodForm),d(5),F(),d(6),F(),d(5),F(),d(16),F(),d(4),F(),d(4),F(),d(5),F(),d(2),m("disabled",e.foodForm.invalid),d(),_(" ",e.editingFood?"Update Food":"Add Food"," ")}}function Ci(n,r){n&1&&(o(0,"div",31),f(1,"mat-spinner",32),s())}function Di(n,r){n&1&&(o(0,"th",48),l(1,"Image"),s())}function wi(n,r){if(n&1&&(o(0,"td",49),f(1,"img",50),s()),n&2){let e=r.$implicit;d(),m("src",e.image,Be)("alt",e.name)}}function Mi(n,r){n&1&&(o(0,"th",48),l(1,"Name"),s())}function xi(n,r){if(n&1&&(o(0,"td",49)(1,"strong"),l(2),s()()),n&2){let e=r.$implicit;d(2),g(e.name)}}function ki(n,r){n&1&&(o(0,"th",48),l(1,"Cuisine"),s())}function Si(n,r){if(n&1&&(o(0,"td",49),l(1),s()),n&2){let e=r.$implicit;d(),g(e.cuisine)}}function Oi(n,r){n&1&&(o(0,"th",48),l(1,"Category"),s())}function Ai(n,r){if(n&1&&(o(0,"td",49)(1,"span",51),l(2),s()()),n&2){let e=r.$implicit;d(2),g(e.category)}}function Ei(n,r){n&1&&(o(0,"th",48),l(1,"Price"),s())}function Ii(n,r){if(n&1&&(o(0,"td",52),l(1),s()),n&2){let e=r.$implicit;d(),_("\u20B9",e.price)}}function Pi(n,r){n&1&&(o(0,"th",48),l(1,"Rating"),s())}function Fi(n,r){if(n&1&&(o(0,"td",49),l(1),re(2,"number"),s()),n&2){let e=r.$implicit;d(),_("\u2B50 ",He(2,1,e.rating,"1.1-1"))}}function Vi(n,r){n&1&&(o(0,"th",48),l(1,"Available"),s())}function Ti(n,r){if(n&1){let e=k();o(0,"td",49)(1,"mat-slide-toggle",53),h("change",function(){let a=v(e).$implicit,i=u(2);return y(i.toggleAvailability(a))}),s()()}if(n&2){let e=r.$implicit;d(),m("checked",e.isAvailable)}}function Ri(n,r){n&1&&(o(0,"th",48),l(1,"Actions"),s())}function Ni(n,r){if(n&1){let e=k();o(0,"td",49)(1,"button",54),h("click",function(){let a=v(e).$implicit,i=u(2);return y(i.openEditForm(a))}),o(2,"mat-icon"),l(3,"edit"),s()(),o(4,"button",55),h("click",function(){let a=v(e).$implicit,i=u(2);return y(i.deleteFood(a))}),o(5,"mat-icon"),l(6,"delete"),s()()()}}function Li(n,r){n&1&&f(0,"tr",56)}function Bi(n,r){n&1&&f(0,"tr",57)}function zi(n,r){if(n&1&&(o(0,"div",33)(1,"table",34),J(2,35),b(3,Di,2,0,"th",36)(4,wi,2,2,"td",37),ee(),J(5,38),b(6,Mi,2,0,"th",36)(7,xi,3,1,"td",37),ee(),J(8,39),b(9,ki,2,0,"th",36)(10,Si,2,1,"td",37),ee(),J(11,40),b(12,Oi,2,0,"th",36)(13,Ai,3,1,"td",37),ee(),J(14,41),b(15,Ei,2,0,"th",36)(16,Ii,2,1,"td",42),ee(),J(17,43),b(18,Pi,2,0,"th",36)(19,Fi,3,4,"td",37),ee(),J(20,44),b(21,Vi,2,0,"th",36)(22,Ti,2,1,"td",37),ee(),J(23,45),b(24,Ri,2,0,"th",36)(25,Ni,7,0,"td",37),ee(),b(26,Li,1,0,"tr",46)(27,Bi,1,0,"tr",47),s()()),n&2){let e=u();d(),m("dataSource",e.filtered),d(25),m("matHeaderRowDef",e.displayedColumns),d(),m("matRowDefColumns",e.displayedColumns)}}var pt=class n{constructor(r,e,t){this.foodService=r;this.fb=e;this.snackBar=t;this.foodForm=this.fb.group({name:["",ce.required],cuisine:["",ce.required],category:["",ce.required],price:[0,[ce.required,ce.min(1)]],prepTime:[30,ce.required],description:[""],image:[""],isAvailable:[!0]})}foodService;fb;snackBar;foods=[];filtered=[];loading=!0;searchQuery="";showForm=!1;editingFood=null;foodForm;displayedColumns=["image","name","cuisine","category","price","rating","available","actions"];ngOnInit(){this.foodService.getAllFoods().subscribe(r=>{this.foods=r,this.filtered=r,this.loading=!1})}applySearch(){let r=this.searchQuery.toLowerCase();this.filtered=this.foods.filter(e=>e.name.toLowerCase().includes(r)||e.cuisine.toLowerCase().includes(r))}openAddForm(){this.editingFood=null,this.foodForm.reset({isAvailable:!0,prepTime:30,price:0}),this.showForm=!0}openEditForm(r){this.editingFood=r,this.foodForm.patchValue(r),this.showForm=!0}saveFood(){if(this.foodForm.invalid)return;let r=this.foodForm.value;if(this.editingFood){let e=this.foods.findIndex(t=>t.id===this.editingFood.id);e>-1&&(this.foods[e]=Q(Q({},this.editingFood),r),this.filtered=[...this.foods]),this.snackBar.open("Food updated successfully!","",{duration:2500})}else{let e=Q({id:Date.now(),ingredients:[],rating:4},r);this.foods=[e,...this.foods],this.filtered=[...this.foods],this.snackBar.open("Food added successfully!","",{duration:2500})}this.showForm=!1}deleteFood(r){confirm(`Delete "${r.name}"?`)&&(this.foods=this.foods.filter(e=>e.id!==r.id),this.filtered=[...this.foods],this.snackBar.open("Food deleted.","",{duration:2e3}))}toggleAvailability(r){let e=this.foods.findIndex(t=>t.id===r.id);e>-1&&(this.foods[e]=Re(Q({},r),{isAvailable:!r.isAvailable}),this.filtered=[...this.foods])}static \u0275fac=function(e){return new(e||n)(G(Za),G(ha),G(et))};static \u0275cmp=w({type:n,selectors:[["app-manage-food"]],standalone:!1,decls:17,vars:5,consts:[[1,"manage-food-page"],[1,"page-header"],["mat-raised-button","","color","primary",3,"click"],["class","form-panel",4,"ngIf"],[1,"search-bar"],["type","text","placeholder","Search food items...",3,"ngModelChange","input","ngModel"],[1,"count"],["class","loading-center",4,"ngIf"],["class","table-wrap",4,"ngIf"],[1,"form-panel"],[3,"ngSubmit","formGroup"],[1,"form-row"],["appearance","outline",1,"half"],["matInput","","formControlName","name","aria-label","abc"],["matInput","","formControlName","cuisine","aria-label","abc"],["formControlName","category"],["value","Breakfast"],["value","Lunch"],["value","Dinner"],["value","Snack"],["value","Dessert"],["value","Beverage"],["appearance","outline",1,"quarter"],["matInput","","type","number","formControlName","price","aria-label","abc"],["matInput","","type","number","formControlName","prepTime","aria-label","abc"],["appearance","outline",1,"full"],["matInput","","formControlName","description","rows","2","aria-label","abc"],["matInput","","formControlName","image","aria-label","abc"],[1,"form-actions"],["mat-raised-button","","color","primary","type","submit",3,"disabled"],["mat-button","","type","button",3,"click"],[1,"loading-center"],["diameter","48"],[1,"table-wrap"],["mat-table","",1,"food-table",3,"dataSource"],["matColumnDef","image"],["mat-header-cell","",4,"matHeaderCellDef"],["mat-cell","",4,"matCellDef"],["matColumnDef","name"],["matColumnDef","cuisine"],["matColumnDef","category"],["matColumnDef","price"],["mat-cell","","class","price-cell",4,"matCellDef"],["matColumnDef","rating"],["matColumnDef","available"],["matColumnDef","actions"],["mat-header-row","",4,"matHeaderRowDef"],["mat-row","",4,"matRowDef","matRowDefColumns"],["mat-header-cell",""],["mat-cell",""],["onerror","this.src = 'https://via.placeholder.com/50?text=F'","alt","",1,"thumb",3,"src","alt"],[1,"cat-badge"],["mat-cell","",1,"price-cell"],["color","primary",3,"change","checked"],["mat-icon-button","","color","primary","matTooltip","Edit",3,"click"],["mat-icon-button","","color","warn","matTooltip","Delete",3,"click"],["mat-header-row",""],["mat-row",""]],template:function(e,t){e&1&&(o(0,"div",0)(1,"div",1)(2,"h1"),l(3,"\u{1F355} Manage Food"),s(),o(4,"button",2),h("click",function(){return t.openAddForm()}),o(5,"mat-icon"),l(6,"add"),s(),l(7," Add New Food "),s()(),b(8,yi,54,4,"div",3),o(9,"div",4)(10,"mat-icon"),l(11,"search"),s(),o(12,"input",5),j("ngModelChange",function(i){return H(t.searchQuery,i)||(t.searchQuery=i),i}),h("input",function(){return t.applySearch()}),s(),P(),o(13,"span",6),l(14),s()(),b(15,Ci,2,0,"div",7)(16,zi,28,3,"div",8),s()),e&2&&(d(8),m("ngIf",t.showForm),d(4),Y("ngModel",t.searchQuery),F(),d(2),_("",t.filtered.length," items"),d(),m("ngIf",t.loading),d(),m("ngIf",!t.loading))},dependencies:[De,ma,We,Ge,$e,ca,Ke,he,ue,tt,Ea,se,ua,pa,Na,Ba,ja,za,La,qa,Ya,Ha,Wa,$a,Va,at,Ia,Pa,it,nt,kt,oa],styles:[".manage-food-page[_ngcontent-%COMP%]{max-width:1200px;margin:0 auto;padding:1.5rem 1rem 3rem}.manage-food-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem}.manage-food-page[_ngcontent-%COMP%]   .page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:1.6rem;font-weight:800;margin:0}.manage-food-page[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]{background:#fff;border-radius:16px;padding:1.5rem;margin-bottom:1.5rem;box-shadow:0 2px 10px #00000014;border-left:4px solid #ff6b35}.manage-food-page[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1.1rem;font-weight:700;margin-bottom:1.2rem}.manage-food-page[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .form-row[_ngcontent-%COMP%]{display:flex;gap:1rem;flex-wrap:wrap}.manage-food-page[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .full[_ngcontent-%COMP%]{width:100%}.manage-food-page[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .half[_ngcontent-%COMP%]{flex:1;min-width:200px}.manage-food-page[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .quarter[_ngcontent-%COMP%]{flex:.5;min-width:130px}.manage-food-page[_ngcontent-%COMP%]   .form-panel[_ngcontent-%COMP%]   .form-actions[_ngcontent-%COMP%]{display:flex;gap:1rem;margin-top:.5rem}.manage-food-page[_ngcontent-%COMP%]   .search-bar[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.6rem;background:#fff;border:1.5px solid #e0e0e0;border-radius:10px;padding:.6rem 1rem;margin-bottom:1rem;max-width:400px}.manage-food-page[_ngcontent-%COMP%]   .search-bar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{border:none;outline:none;flex:1;font-size:.95rem}.manage-food-page[_ngcontent-%COMP%]   .search-bar[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%]{color:#aaa}.manage-food-page[_ngcontent-%COMP%]   .search-bar[_ngcontent-%COMP%]   .count[_ngcontent-%COMP%]{margin-left:auto;font-size:.82rem;color:#888}.manage-food-page[_ngcontent-%COMP%]   .loading-center[_ngcontent-%COMP%]{display:flex;justify-content:center;padding:3rem}.manage-food-page[_ngcontent-%COMP%]   .table-wrap[_ngcontent-%COMP%]{border-radius:12px;overflow:hidden;box-shadow:0 2px 8px #00000012}.manage-food-page[_ngcontent-%COMP%]   .table-wrap[_ngcontent-%COMP%]   .food-table[_ngcontent-%COMP%]{width:100%}.manage-food-page[_ngcontent-%COMP%]   .table-wrap[_ngcontent-%COMP%]   .food-table[_ngcontent-%COMP%]   .thumb[_ngcontent-%COMP%]{width:48px;height:48px;border-radius:8px;object-fit:cover;display:block}.manage-food-page[_ngcontent-%COMP%]   .table-wrap[_ngcontent-%COMP%]   .food-table[_ngcontent-%COMP%]   .cat-badge[_ngcontent-%COMP%]{background:#fff3e0;color:#e65100;border-radius:8px;padding:2px 8px;font-size:.78rem;font-weight:600}.manage-food-page[_ngcontent-%COMP%]   .table-wrap[_ngcontent-%COMP%]   .food-table[_ngcontent-%COMP%]   .price-cell[_ngcontent-%COMP%]{font-weight:700;color:#ff6b35}.manage-food-page[_ngcontent-%COMP%]   .table-wrap[_ngcontent-%COMP%]   .food-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{font-weight:700;background:#fafafa}.manage-food-page[_ngcontent-%COMP%]   .table-wrap[_ngcontent-%COMP%]   .food-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover   td[_ngcontent-%COMP%]{background:#fffaf8}"]})};function Hi(n,r){if(n&1&&(o(0,"div",8),l(1),s()),n&2){let e=u();d(),ae(" \u{1F514} ",e.newOrderCount," new order",e.newOrderCount>1?"s":""," ")}}function ji(n,r){if(n&1){let e=k();o(0,"button",9),h("click",function(){let a=v(e).$implicit,i=u();return i.selectedStatus=a.value,y(i.filter())}),l(1),o(2,"span",10),l(3),s()()}if(n&2){let e=r.$implicit,t=u();S("active",t.selectedStatus===e.value),d(),_(" ",e.label," "),d(2),_(" ",t.getStatusCount(e.value)," ")}}function qi(n,r){n&1&&(o(0,"div",11),l(1," No orders found for this status. "),s())}function Wi(n,r){if(n&1&&(o(0,"div",30),f(1,"img",31),o(2,"span",32),l(3),s(),o(4,"span",33),l(5),s(),o(6,"span",34),l(7),s()()),n&2){let e=r.$implicit;d(),m("src",e.food.image,Be)("alt",e.food.name),d(2),g(e.food.name),d(2),_("\xD7 ",e.quantity),d(2),_("\u20B9",e.food.price*e.quantity)}}function $i(n,r){if(n&1){let e=k();o(0,"button",38),h("click",function(){v(e);let a=u(3).$implicit,i=u();return y(i.advanceStatus(a))}),l(1),s()}if(n&2){let e=u(3).$implicit,t=u();d(),_(" ",t.nextStatusLabels[e.status]," ")}}function Ki(n,r){if(n&1){let e=k();o(0,"button",39),h("click",function(){v(e);let a=u(3).$implicit,i=u();return y(i.rejectOrder(a))}),l(1," \u2715 Reject Order "),s()}}function Gi(n,r){if(n&1&&(o(0,"div",35),b(1,$i,2,1,"button",36)(2,Ki,2,0,"button",37),s()),n&2){let e=u(2).$implicit,t=u();d(),m("ngIf",t.nextStatusLabels[e.status]),d(),m("ngIf",e.status==="placed")}}function Ui(n,r){if(n&1&&(o(0,"div",24)(1,"div",25)(2,"div",26)(3,"h4"),l(4,"Items Ordered"),s(),b(5,Wi,8,5,"div",27),s(),o(6,"div",28)(7,"h4"),l(8,"Delivery Address"),s(),o(9,"p"),l(10),f(11,"br"),l(12),s(),o(13,"h4"),l(14,"Payment"),s(),o(15,"p"),l(16),re(17,"uppercase"),s()()(),b(18,Gi,3,2,"div",29),s()),n&2){let e=u().$implicit;d(5),m("ngForOf",e.items),d(5),ae(" ",e.address.label,": ",e.address.street,","),d(2),ae(" ",e.address.city," - ",e.address.pincode," "),d(4),g(Ie(17,7,e.paymentMethod)),d(2),m("ngIf",e.status!=="delivered"&&e.status!=="rejected")}}function Qi(n,r){if(n&1){let e=k();o(0,"div",12)(1,"div",13),h("click",function(){let a=v(e).$implicit,i=u();return y(i.toggleExpand(a.id))}),o(2,"div",14)(3,"div",15),l(4),s(),o(5,"div",16),l(6),re(7,"date"),s()(),o(8,"div",17)(9,"span",18),l(10),s(),o(11,"span",19),l(12),s()(),o(13,"div",20)(14,"span",21),l(15),re(16,"titlecase"),s(),o(17,"mat-icon",22),l(18," expand_more "),s()()(),b(19,Ui,19,9,"div",23),s()}if(n&2){let e=r.$implicit,t=u();d(4),g(e.id),d(2),g(He(7,10,e.createdAt,"short")),d(4),_("",e.items.length," item(s)"),d(2),_("\u20B9",e.total),d(2),z("background",t.statusColors[e.status]),d(),_(" ",Ie(16,13,e.status)," "),d(2),S("rotated",t.expandedOrderId===e.id),d(2),m("ngIf",t.expandedOrderId===e.id)}}var ut=class n{constructor(r,e){this.orderService=r;this.snackBar=e}orderService;snackBar;allOrders=[];filteredOrders=[];selectedStatus="all";expandedOrderId=null;statusOptions=[{value:"all",label:"All Orders"},{value:"placed",label:"New Orders"},{value:"accepted",label:"Accepted"},{value:"preparing",label:"Preparing"},{value:"ready",label:"Ready"},{value:"out_for_delivery",label:"Out for Delivery"},{value:"delivered",label:"Delivered"},{value:"rejected",label:"Rejected"}];nextStatusMap={placed:"accepted",accepted:"preparing",preparing:"ready",ready:"out_for_delivery",out_for_delivery:"delivered"};nextStatusLabels={placed:"Accept Order",accepted:"Start Preparing",preparing:"Mark Ready",ready:"Out for Delivery",out_for_delivery:"Mark Delivered"};statusColors={placed:"#1976d2",accepted:"#388e3c",preparing:"#f57c00",ready:"#7b1fa2",out_for_delivery:"#0288d1",delivered:"#2e7d32",rejected:"#c62828"};ngOnInit(){this.loadOrders()}loadOrders(){this.allOrders=[...this.orderService.allOrders].reverse(),this.filter()}filter(){this.filteredOrders=this.selectedStatus==="all"?this.allOrders:this.allOrders.filter(r=>r.status===this.selectedStatus)}advanceStatus(r){let e=this.nextStatusMap[r.status];e&&(this.orderService.updateOrderStatus(r.id,e),this.snackBar.open(`Order ${r.id} \u2192 ${e}`,"",{duration:2500}),this.loadOrders())}rejectOrder(r){confirm(`Reject order ${r.id}?`)&&(this.orderService.updateOrderStatus(r.id,"rejected"),this.snackBar.open(`Order ${r.id} rejected.`,"",{duration:2500}),this.loadOrders())}toggleExpand(r){this.expandedOrderId=this.expandedOrderId===r?null:r}get newOrderCount(){return this.allOrders.filter(r=>r.status==="placed").length}getStatusCount(r){return r==="all"?this.allOrders.length:this.allOrders.filter(e=>e.status===r).length}static \u0275fac=function(e){return new(e||n)(G(ot),G(et))};static \u0275cmp=w({type:n,selectors:[["app-manage-orders"]],standalone:!1,decls:10,vars:4,consts:[[1,"manage-orders-page"],[1,"page-header"],["class","new-badge",4,"ngIf"],[1,"status-tabs"],[3,"active","click",4,"ngFor","ngForOf"],[1,"orders-list"],["class","empty-state",4,"ngIf"],["class","order-card",4,"ngFor","ngForOf"],[1,"new-badge"],[3,"click"],[1,"tab-count"],[1,"empty-state"],[1,"order-card"],[1,"order-header",3,"click"],[1,"order-meta"],[1,"order-id"],[1,"order-time"],[1,"order-center"],[1,"item-count"],[1,"order-total"],[1,"order-right"],[1,"status-pill"],[1,"expand-icon"],["class","order-details",4,"ngIf"],[1,"order-details"],[1,"details-grid"],[1,"items-list"],["class","order-item",4,"ngFor","ngForOf"],[1,"delivery-info"],["class","action-row",4,"ngIf"],[1,"order-item"],["onerror","this.src = 'https://via.placeholder.com/44?text=F'","alt","",3,"src","alt"],[1,"item-name"],[1,"item-qty"],[1,"item-price"],[1,"action-row"],["mat-raised-button","","color","primary",3,"click",4,"ngIf"],["mat-stroked-button","","color","warn",3,"click",4,"ngIf"],["mat-raised-button","","color","primary",3,"click"],["mat-stroked-button","","color","warn",3,"click"]],template:function(e,t){e&1&&(o(0,"div",0)(1,"div",1)(2,"h1"),l(3,"\u{1F4CB} Manage Orders"),s(),b(4,Hi,2,2,"div",2),s(),o(5,"div",3),b(6,ji,4,4,"button",4),s(),o(7,"div",5),b(8,qi,2,0,"div",6)(9,Qi,20,15,"div",7),s()()),e&2&&(d(4),m("ngIf",t.newOrderCount>0),d(2),m("ngForOf",t.statusOptions),d(2),m("ngIf",t.filteredOrders.length===0),d(),m("ngForOf",t.filteredOrders))},dependencies:[oe,De,he,tt,ia,qe,ra],styles:[".manage-orders-page[_ngcontent-%COMP%]{padding:24px;min-height:100vh;background:#f8f6f2;font-family:Poppins,sans-serif}.page-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;margin-bottom:25px}.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;color:#2d3436;font-size:2rem;font-weight:700}.new-badge[_ngcontent-%COMP%]{background:linear-gradient(135deg,#ff6b35,#ff9f43);color:#fff;padding:10px 18px;border-radius:30px;font-weight:600;box-shadow:0 5px 15px #ff6b354d}.status-tabs[_ngcontent-%COMP%]{display:flex;gap:12px;flex-wrap:wrap;margin-bottom:25px}.status-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:none;background:#fff;color:#444;padding:12px 18px;border-radius:14px;cursor:pointer;font-weight:600;transition:all .3s ease;box-shadow:0 3px 10px #00000014}.status-tabs[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{transform:translateY(-2px)}.status-tabs[_ngcontent-%COMP%]   button.active[_ngcontent-%COMP%]{background:linear-gradient(135deg,#ff6b35,#ff9f43);color:#fff}.tab-count[_ngcontent-%COMP%]{margin-left:8px;background:#ffffff40;padding:2px 8px;border-radius:12px;font-size:12px}.orders-list[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:18px}.order-card[_ngcontent-%COMP%]{background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 8px 25px #00000014;transition:all .3s ease}.order-card[_ngcontent-%COMP%]:hover{transform:translateY(-3px)}.order-header[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center;padding:18px 22px;cursor:pointer}.order-meta[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:5px}.order-id[_ngcontent-%COMP%]{font-weight:700;color:#2d3436;font-size:1.1rem}.order-time[_ngcontent-%COMP%]{color:#888;font-size:13px}.order-center[_ngcontent-%COMP%]{display:flex;align-items:center;gap:18px}.item-count[_ngcontent-%COMP%]{color:#666;font-weight:500}.order-total[_ngcontent-%COMP%]{color:#ff6b35;font-size:1.2rem;font-weight:700}.order-right[_ngcontent-%COMP%]{display:flex;align-items:center;gap:15px}.status-pill[_ngcontent-%COMP%]{color:#fff;padding:8px 14px;border-radius:25px;font-size:13px;font-weight:600;text-transform:capitalize}.expand-icon[_ngcontent-%COMP%]{transition:transform .3s ease}.expand-icon.rotated[_ngcontent-%COMP%]{transform:rotate(180deg)}.order-details[_ngcontent-%COMP%]{border-top:1px solid #eee;padding:20px;background:#fffdf9}.details-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:2fr 1fr;gap:25px}.items-list[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%], .delivery-info[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%]{margin-bottom:12px;color:#2d3436}.order-item[_ngcontent-%COMP%]{display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;background:#fafafa;margin-bottom:10px}.order-item[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:50px;height:50px;border-radius:12px;object-fit:cover}.item-name[_ngcontent-%COMP%]{flex:1;font-weight:500}.item-qty[_ngcontent-%COMP%]{color:#777}.item-price[_ngcontent-%COMP%]{font-weight:700;color:#ff6b35}.delivery-info[_ngcontent-%COMP%]{background:#fff;padding:18px;border-radius:14px;box-shadow:0 3px 10px #0000000d}.delivery-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-bottom:15px;color:#555;line-height:1.6}.action-row[_ngcontent-%COMP%]{margin-top:20px;display:flex;gap:12px}.action-row[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border-radius:12px!important;font-weight:600;padding:10px 22px!important}.empty-state[_ngcontent-%COMP%]{text-align:center;padding:60px;background:#fff;border-radius:18px;color:#888;font-size:1.1rem;box-shadow:0 5px 15px #0000000f}@media(max-width:900px){.details-grid[_ngcontent-%COMP%]{grid-template-columns:1fr}.order-header[_ngcontent-%COMP%]{flex-direction:column;align-items:flex-start;gap:12px}.order-center[_ngcontent-%COMP%], .order-right[_ngcontent-%COMP%]{width:100%;justify-content:space-between}}"]})};var Zi=(n,r)=>e=>e.active,Xi=(n,r)=>(e,t)=>e+t.usageCount;function Ji(n,r){if(n&1){let e=k();o(0,"div",12)(1,"div",13)(2,"h2"),l(3),s(),o(4,"span",14),l(5),s()(),o(6,"div",15)(7,"p"),l(8),s(),o(9,"p"),l(10),s(),o(11,"p"),l(12),s()(),o(13,"div",16)(14,"button",17),h("click",function(){let a=v(e).$implicit,i=u();return y(i.toggleCoupon(a))}),l(15),s(),o(16,"button",18),h("click",function(){let a=v(e).$implicit,i=u();return y(i.deleteCoupon(a.id))}),l(17,"Delete"),s()()()}if(n&2){let e=r.$implicit;d(3),g(e.code),d(),S("active",e.active)("inactive",!e.active),d(),_(" ",e.active?"Active":"Inactive"," "),d(3),_("\u{1F525} Discount: ",e.discount,"%"),d(2),_("\u{1F4C5} Expiry: ",e.expiry),d(2),_("\u{1F6D2} Used: ",e.usageCount," times"),d(3),_(" ",e.active?"Disable":"Enable"," ")}}var ht=class n{couponCode="";discount=10;expiry="";coupons=[{id:1,code:"WELCOME20",discount:20,expiry:"2026-12-31",active:!0,usageCount:124},{id:2,code:"PIZZA50",discount:50,expiry:"2026-10-10",active:!0,usageCount:68}];createCoupon(){!this.couponCode||!this.expiry||(this.coupons.unshift({id:Date.now(),code:this.couponCode.toUpperCase(),discount:this.discount,expiry:this.expiry,active:!0,usageCount:0}),this.couponCode="",this.discount=10,this.expiry="")}toggleCoupon(r){r.active=!r.active}deleteCoupon(r){this.coupons=this.coupons.filter(e=>e.id!==r)}static \u0275fac=function(e){return new(e||n)};static \u0275cmp=w({type:n,selectors:[["app-manage-coupons"]],standalone:!1,decls:31,vars:9,consts:[[1,"stats-row"],[1,"stat-card"],[1,"coupon-page"],[1,"page-header"],[1,"create-card"],[1,"form-grid"],["type","text","placeholder","Coupon Code",3,"ngModelChange","ngModel"],["type","number","placeholder","Discount %",3,"ngModelChange","ngModel"],["type","date",3,"ngModelChange","ngModel"],[3,"click"],[1,"coupon-grid"],["class","coupon-card",4,"ngFor","ngForOf"],[1,"coupon-card"],[1,"coupon-top"],[1,"status"],[1,"coupon-info"],[1,"coupon-actions"],[1,"toggle-btn",3,"click"],[1,"delete-btn",3,"click"]],template:function(e,t){e&1&&(o(0,"div",0)(1,"div",1)(2,"h2"),l(3),s(),o(4,"p"),l(5,"Total Coupons"),s()(),o(6,"div",1)(7,"h2"),l(8),s(),o(9,"p"),l(10,"Active Coupons"),s()(),o(11,"div",1)(12,"h2"),l(13),s(),o(14,"p"),l(15,"Total Usage"),s()()(),o(16,"div",2)(17,"div",3)(18,"h1"),l(19,"\u{1F39F} Manage Coupons"),s()(),o(20,"div",4)(21,"h3"),l(22,"Create New Coupon"),s(),o(23,"div",5)(24,"input",6),j("ngModelChange",function(i){return H(t.couponCode,i)||(t.couponCode=i),i}),s(),P(),o(25,"input",7),j("ngModelChange",function(i){return H(t.discount,i)||(t.discount=i),i}),s(),P(),o(26,"input",8),j("ngModelChange",function(i){return H(t.expiry,i)||(t.expiry=i),i}),s(),P(),o(27,"button",9),h("click",function(){return t.createCoupon()}),l(28,"Create Coupon"),s()()(),o(29,"div",10),b(30,Ji,18,10,"div",11),s()()),e&2&&(d(3),g(t.coupons.length),d(5),g(t.coupons.filter(wt(7,Zi,t)).length),d(5),_(" ",t.coupons.reduce(wt(8,Xi,t),0)," "),d(11),Y("ngModel",t.couponCode),F(),d(),Y("ngModel",t.discount),F(),d(),Y("ngModel",t.expiry),F(),d(4),m("ngForOf",t.coupons))},dependencies:[oe,We,Ge,$e,Ke],styles:['.coupon-page[_ngcontent-%COMP%]{padding:24px;min-height:100vh;background:#f8f6f2;font-family:Poppins,sans-serif}.page-header[_ngcontent-%COMP%]{margin-bottom:25px}.page-header[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{margin:0;color:#2d3436;font-size:2rem;font-weight:700}.stats-row[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:20px;margin-bottom:25px}.stat-card[_ngcontent-%COMP%]{background:linear-gradient(135deg,#ff6b35,#ff9f43);color:#fff;padding:25px;border-radius:18px;box-shadow:0 8px 20px #ff6b3540;transition:.3s ease}.stat-card[_ngcontent-%COMP%]:hover{transform:translateY(-5px)}.stat-card[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;font-size:2rem;font-weight:700}.stat-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin-top:8px;opacity:.9;font-size:14px}.create-card[_ngcontent-%COMP%]{background:#fff;padding:24px;border-radius:18px;margin-bottom:30px;box-shadow:0 6px 20px #00000014}.create-card[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%]{margin-bottom:20px;color:#2d3436}.form-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:2fr 1fr 1fr auto;gap:15px}.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]{padding:12px 15px;border:2px solid #ececec;border-radius:12px;outline:none;font-size:14px;transition:.3s}.form-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]:focus{border-color:#ff6b35}.form-grid[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{border:none;padding:12px 20px;border-radius:12px;background:linear-gradient(135deg,#ff6b35,#ff9f43);color:#fff;font-weight:600;cursor:pointer;transition:.3s}.form-grid[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]:hover{transform:translateY(-2px);box-shadow:0 6px 15px #ff6b354d}.coupon-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(330px,1fr));gap:20px}.coupon-card[_ngcontent-%COMP%]{background:#fff;border-radius:20px;padding:22px;position:relative;overflow:hidden;box-shadow:0 6px 20px #00000014;transition:.3s ease}.coupon-card[_ngcontent-%COMP%]:hover{transform:translateY(-4px)}.coupon-card[_ngcontent-%COMP%]:before, .coupon-card[_ngcontent-%COMP%]:after{content:"";position:absolute;width:24px;height:24px;background:#f8f6f2;border-radius:50%;top:50%;transform:translateY(-50%)}.coupon-card[_ngcontent-%COMP%]:before{left:-12px}.coupon-card[_ngcontent-%COMP%]:after{right:-12px}.coupon-top[_ngcontent-%COMP%]{display:flex;justify-content:space-between;align-items:center}.coupon-top[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{margin:0;color:#ff6b35;letter-spacing:1px;font-size:1.3rem}.status[_ngcontent-%COMP%]{padding:6px 12px;border-radius:25px;font-size:12px;font-weight:600}.active[_ngcontent-%COMP%]{background:#d4f8df;color:#1b8f42}.inactive[_ngcontent-%COMP%]{background:#ffe0e0;color:#d63031}.coupon-info[_ngcontent-%COMP%]{margin-top:18px}.coupon-info[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{margin:10px 0;color:#555;font-size:15px}.coupon-actions[_ngcontent-%COMP%]{display:flex;gap:10px;margin-top:20px}.toggle-btn[_ngcontent-%COMP%], .delete-btn[_ngcontent-%COMP%]{flex:1;border:none;padding:11px;border-radius:10px;font-weight:600;cursor:pointer;transition:.3s}.toggle-btn[_ngcontent-%COMP%]{background:#27ae60;color:#fff}.toggle-btn[_ngcontent-%COMP%]:hover{background:#219150}.delete-btn[_ngcontent-%COMP%]{background:#e74c3c;color:#fff}.delete-btn[_ngcontent-%COMP%]:hover{background:#d63031}@media(max-width:768px){.form-grid[_ngcontent-%COMP%], .coupon-grid[_ngcontent-%COMP%], .stats-row[_ngcontent-%COMP%]{grid-template-columns:1fr}}']})};function er(n,r){if(n&1&&(o(0,"div",18)(1,"div",19),f(2,"div",20),s(),o(3,"div",21),l(4),s()()),n&2){let e=r.$implicit,t=u();d(2),z("height",e.revenue/t.barMaxRevenue*100,"%"),m("matTooltip","\u20B9"+e.revenue+" \xB7 "+e.orders+" orders"),d(2),g(e.month)}}function tr(n,r){n&1&&(o(0,"div",22),l(1,"No delivered orders yet."),s())}function ar(n,r){if(n&1&&(o(0,"tr")(1,"td"),l(2),s(),o(3,"td"),l(4),s(),o(5,"td"),l(6),s(),o(7,"td",25),l(8),s()()),n&2){let e=r.$implicit,t=r.index;d(2),g(t+1),d(2),g(e.name),d(2),g(e.count),d(2),_("\u20B9",e.revenue)}}function nr(n,r){if(n&1&&(o(0,"table",23)(1,"thead")(2,"tr")(3,"th"),l(4,"#"),s(),o(5,"th"),l(6,"Item"),s(),o(7,"th"),l(8,"Qty Sold"),s(),o(9,"th"),l(10,"Revenue"),s()()(),o(11,"tbody"),b(12,ar,9,4,"tr",24),s()()),n&2){let e=u();d(12),m("ngForOf",e.topItems)}}function ir(n,r){n&1&&(o(0,"div",22),l(1,"No orders placed yet."),s())}function rr(n,r){if(n&1&&(o(0,"div",28)(1,"div",29),f(2,"span",30),l(3),re(4,"titlecase"),s(),o(5,"div",31),f(6,"div",32),s(),o(7,"div",33),l(8),s()()),n&2){let e=r.$implicit,t=u(2);d(2),z("background",e.color),d(),_(" ",Ie(4,8,e.status)," "),d(3),z("width",e.count/t.totalOrders*100,"%")("background",e.color),d(2),g(e.count)}}function or(n,r){if(n&1&&(o(0,"div",26),b(1,rr,9,10,"div",27),s()),n&2){let e=u();d(),m("ngForOf",e.ordersByStatus)}}function sr(n,r){n&1&&(o(0,"div",22),l(1,"No customer data yet."),s())}function dr(n,r){if(n&1&&(o(0,"tr")(1,"td"),l(2),s(),o(3,"td"),l(4),s(),o(5,"td",25),l(6),s()()),n&2){let e=r.$implicit;d(2),g(e.name),d(2),g(e.orders),d(2),_("\u20B9",e.spent)}}function lr(n,r){if(n&1&&(o(0,"table",23)(1,"thead")(2,"tr")(3,"th"),l(4,"Customer"),s(),o(5,"th"),l(6,"Total Orders"),s(),o(7,"th"),l(8,"Total Spent"),s()()(),o(9,"tbody"),b(10,dr,7,3,"tr",24),s()()),n&2){let e=u();d(10),m("ngForOf",e.customerData)}}var gt=class n{constructor(r){this.orderService=r}orderService;activeTab=0;totalRevenue=0;totalOrders=0;avgOrderValue=0;deliveredOrders=0;ordersByStatus=[];topItems=[];customerData=[];monthlySales=[];orders=[];ngOnInit(){this.orders=this.orderService.allOrders,this.buildSalesReport(),this.buildOrderReport(),this.buildCustomerReport(),this.buildMonthlySales()}buildSalesReport(){let r=this.orders.filter(t=>t.status==="delivered");this.totalRevenue=r.reduce((t,a)=>t+a.total,0),this.totalOrders=this.orders.length,this.deliveredOrders=r.length,this.avgOrderValue=r.length?Math.round(this.totalRevenue/r.length):0;let e=new Map;r.forEach(t=>{t.items.forEach(a=>{let i=a.food.name,c=e.get(i)||{count:0,revenue:0};e.set(i,{count:c.count+a.quantity,revenue:c.revenue+a.food.price*a.quantity})})}),this.topItems=Array.from(e.entries()).map(([t,a])=>Q({name:t},a)).sort((t,a)=>a.count-t.count).slice(0,10)}buildOrderReport(){let r={placed:"#1976d2",accepted:"#388e3c",preparing:"#f57c00",ready:"#7b1fa2",out_for_delivery:"#0288d1",delivered:"#2e7d32",rejected:"#c62828"},e=new Map;this.orders.forEach(t=>e.set(t.status,(e.get(t.status)||0)+1)),this.ordersByStatus=Array.from(e.entries()).map(([t,a])=>({status:t,count:a,color:r[t]||"#888"}))}buildCustomerReport(){let r=new Map;this.orders.forEach(e=>{let t=r.get(e.userId)||{name:`User #${e.userId}`,orders:0,spent:0};r.set(e.userId,{name:t.name,orders:t.orders+1,spent:t.spent+e.total})}),this.customerData=Array.from(r.values()).sort((e,t)=>t.spent-e.spent)}buildMonthlySales(){let r=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],e=new Date;this.monthlySales=r.map((t,a)=>{let i=this.orders.filter(c=>{let D=new Date(c.createdAt);return D.getMonth()===a&&D.getFullYear()===e.getFullYear()&&c.status==="delivered"});return{month:t,revenue:i.reduce((c,D)=>c+D.total,0),orders:i.length}})}get barMaxRevenue(){return Math.max(...this.monthlySales.map(r=>r.revenue),1)}static \u0275fac=function(e){return new(e||n)(G(ot))};static \u0275cmp=w({type:n,selectors:[["app-reports"]],standalone:!1,decls:57,vars:14,consts:[[1,"reports-page"],["color","primary",3,"selectedIndexChange","selectedIndex"],["label","\u{1F4C8} Sales Report"],[1,"tab-content"],[1,"kpi-grid"],[1,"kpi-card"],[1,"kpi-icon"],[1,"kpi-value"],[1,"kpi-label"],[1,"chart-section"],[1,"bar-chart"],["class","bar-group",4,"ngFor","ngForOf"],[1,"top-items-section"],["class","no-data",4,"ngIf"],["class","data-table",4,"ngIf"],["label","\u{1F4CB} Order Report"],["class","status-breakdown",4,"ngIf"],["label","\u{1F465} Customer Report"],[1,"bar-group"],[1,"bar-wrap"],[1,"bar",3,"matTooltip"],[1,"bar-label"],[1,"no-data"],[1,"data-table"],[4,"ngFor","ngForOf"],[1,"revenue-cell"],[1,"status-breakdown"],["class","status-row",4,"ngFor","ngForOf"],[1,"status-row"],[1,"status-label"],[1,"dot"],[1,"progress-bar-wrap"],[1,"progress-bar"],[1,"status-count"]],template:function(e,t){e&1&&(o(0,"div",0)(1,"h1"),l(2,"\u{1F4CA} Reports"),s(),o(3,"mat-tab-group",1),j("selectedIndexChange",function(i){return H(t.activeTab,i)||(t.activeTab=i),i}),o(4,"mat-tab",2)(5,"div",3)(6,"div",4)(7,"div",5)(8,"div",6),l(9,"\u{1F4B0}"),s(),o(10,"div",7),l(11),s(),o(12,"div",8),l(13,"Total Revenue"),s()(),o(14,"div",5)(15,"div",6),l(16,"\u{1F4E6}"),s(),o(17,"div",7),l(18),s(),o(19,"div",8),l(20,"Total Orders"),s()(),o(21,"div",5)(22,"div",6),l(23,"\u2705"),s(),o(24,"div",7),l(25),s(),o(26,"div",8),l(27,"Delivered"),s()(),o(28,"div",5)(29,"div",6),l(30,"\u{1F9FE}"),s(),o(31,"div",7),l(32),s(),o(33,"div",8),l(34,"Avg. Order Value"),s()()(),o(35,"div",9)(36,"h2"),l(37),s(),o(38,"div",10),b(39,er,5,4,"div",11),s()(),o(40,"div",12)(41,"h2"),l(42,"Top Selling Items"),s(),b(43,tr,2,0,"div",13)(44,nr,13,1,"table",14),s()()(),o(45,"mat-tab",15)(46,"div",3)(47,"h2"),l(48,"Orders by Status"),s(),b(49,ir,2,0,"div",13)(50,or,2,1,"div",16),s()(),o(51,"mat-tab",17)(52,"div",3)(53,"h2"),l(54,"Customer Summary"),s(),b(55,sr,2,0,"div",13)(56,lr,11,1,"table",14),s()()()()),e&2&&(d(3),Y("selectedIndex",t.activeTab),d(8),_("\u20B9",t.totalRevenue),d(7),g(t.totalOrders),d(7),g(t.deliveredOrders),d(7),_("\u20B9",t.avgOrderValue),d(5),ae("Monthly Revenue (",t.monthlySales[0]?.month," - ",t.monthlySales[11]?.month,")"),d(2),m("ngForOf",t.monthlySales),d(4),m("ngIf",t.topItems.length===0),d(),m("ngIf",t.topItems.length>0),d(5),m("ngIf",t.ordersByStatus.length===0),d(),m("ngIf",t.ordersByStatus.length>0),d(5),m("ngIf",t.customerData.length===0),d(),m("ngIf",t.customerData.length>0))},dependencies:[oe,De,se,Ga,Ua,qe],styles:[".reports-page[_ngcontent-%COMP%]{max-width:1100px;margin:0 auto;padding:1.5rem 1rem 3rem}.reports-page[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-size:1.6rem;font-weight:800;margin-bottom:1.5rem}.reports-page[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%]{font-size:1.1rem;font-weight:700;margin:1.5rem 0 1rem}.reports-page[_ngcontent-%COMP%]   .tab-content[_ngcontent-%COMP%]{padding:1.5rem 0}.reports-page[_ngcontent-%COMP%]   .kpi-grid[_ngcontent-%COMP%]{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:1rem}.reports-page[_ngcontent-%COMP%]   .kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]{background:#fff;border-radius:16px;padding:1.5rem;text-align:center;box-shadow:0 2px 8px #00000012}.reports-page[_ngcontent-%COMP%]   .kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]   .kpi-icon[_ngcontent-%COMP%]{font-size:2rem;margin-bottom:.5rem}.reports-page[_ngcontent-%COMP%]   .kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]   .kpi-value[_ngcontent-%COMP%]{font-size:1.5rem;font-weight:800;color:#ff6b35}.reports-page[_ngcontent-%COMP%]   .kpi-grid[_ngcontent-%COMP%]   .kpi-card[_ngcontent-%COMP%]   .kpi-label[_ngcontent-%COMP%]{font-size:.82rem;color:#888;margin-top:.2rem}.reports-page[_ngcontent-%COMP%]   .chart-section[_ngcontent-%COMP%]{background:#fff;border-radius:16px;padding:1.5rem;box-shadow:0 2px 8px #00000012;margin-top:1.5rem}.reports-page[_ngcontent-%COMP%]   .chart-section[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]{display:flex;align-items:flex-end;gap:.5rem;height:180px;padding:.5rem 0}.reports-page[_ngcontent-%COMP%]   .chart-section[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-group[_ngcontent-%COMP%]{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px}.reports-page[_ngcontent-%COMP%]   .chart-section[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-group[_ngcontent-%COMP%]   .bar-wrap[_ngcontent-%COMP%]{flex:1;width:100%;display:flex;align-items:flex-end}.reports-page[_ngcontent-%COMP%]   .chart-section[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-group[_ngcontent-%COMP%]   .bar[_ngcontent-%COMP%]{width:100%;background:linear-gradient(180deg,#ff6b35,#ffa726);border-radius:6px 6px 0 0;min-height:4px;transition:height .4s;cursor:pointer}.reports-page[_ngcontent-%COMP%]   .chart-section[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-group[_ngcontent-%COMP%]   .bar[_ngcontent-%COMP%]:hover{filter:brightness(1.1)}.reports-page[_ngcontent-%COMP%]   .chart-section[_ngcontent-%COMP%]   .bar-chart[_ngcontent-%COMP%]   .bar-group[_ngcontent-%COMP%]   .bar-label[_ngcontent-%COMP%]{font-size:.72rem;color:#888}.reports-page[_ngcontent-%COMP%]   .top-items-section[_ngcontent-%COMP%]{margin-top:1.5rem}.reports-page[_ngcontent-%COMP%]   .status-breakdown[_ngcontent-%COMP%]{background:#fff;border-radius:16px;padding:1.5rem;box-shadow:0 2px 8px #00000012}.reports-page[_ngcontent-%COMP%]   .status-breakdown[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]{display:flex;align-items:center;gap:1rem;margin-bottom:.8rem}.reports-page[_ngcontent-%COMP%]   .status-breakdown[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .status-label[_ngcontent-%COMP%]{display:flex;align-items:center;gap:.5rem;min-width:160px;font-size:.9rem}.reports-page[_ngcontent-%COMP%]   .status-breakdown[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .status-label[_ngcontent-%COMP%]   .dot[_ngcontent-%COMP%]{width:10px;height:10px;border-radius:50%;flex-shrink:0}.reports-page[_ngcontent-%COMP%]   .status-breakdown[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .progress-bar-wrap[_ngcontent-%COMP%]{flex:1;background:#f0f0f0;border-radius:6px;height:12px;overflow:hidden}.reports-page[_ngcontent-%COMP%]   .status-breakdown[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .progress-bar-wrap[_ngcontent-%COMP%]   .progress-bar[_ngcontent-%COMP%]{height:100%;border-radius:6px;transition:width .4s;min-width:4px}.reports-page[_ngcontent-%COMP%]   .status-breakdown[_ngcontent-%COMP%]   .status-row[_ngcontent-%COMP%]   .status-count[_ngcontent-%COMP%]{font-weight:700;min-width:32px;text-align:right}.reports-page[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]{width:100%;border-collapse:collapse;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px #00000012}.reports-page[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]{background:#fafafa;padding:.8rem 1rem;text-align:left;font-weight:700;font-size:.88rem;color:#555}.reports-page[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]{padding:.8rem 1rem;border-top:1px solid #f0f0f0;font-size:.9rem}.reports-page[_ngcontent-%COMP%]   .data-table[_ngcontent-%COMP%]   .revenue-cell[_ngcontent-%COMP%]{font-weight:700;color:#ff6b35}.reports-page[_ngcontent-%COMP%]   .no-data[_ngcontent-%COMP%]{text-align:center;padding:3rem;color:#aaa;background:#fff;border-radius:12px}"]})};var cr=[{path:"dashboard",component:Te},{path:"manage-food",component:pt},{path:"manage-orders",component:ut},{path:"manage-coupons",component:ht},{path:"reports",component:gt},{path:"",redirectTo:"dashboard",pathMatch:"full"}],_n=class n{static \u0275fac=function(e){return new(e||n)};static \u0275mod=N({type:n});static \u0275inj=R({imports:[Pe,Pe,Mt,Te,Ja,ga,Mt,sa.forChild(cr),Ka,Ta,rt,Aa,Oa,en,tn,an,Qa,Fa,hn,gn]})};export{_n as AdminModule};
