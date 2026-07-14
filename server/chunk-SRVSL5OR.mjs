import './polyfills.server.mjs';
import{A as x,D as q,E as H,F as A,Fd as O,G as w,Ga as ae,Gd as ke,H as o,Ha as ie,Hd as ve,Ia as re,Jd as j,Kd as ge,L as Z,M as K,Mb as me,Na as g,Nd as ye,Oa as b,P as f,Pa as se,Q as X,Rd as Se,S as Q,Td as xe,Wa as oe,Wd as Ae,X as W,Ya as I,Yd as U,Zc as ue,_a as M,c as u,cb as ce,d as J,da as G,db as D,ea as Y,eb as E,ee as we,gd as he,ge as Be,hb as le,i as p,ic as m,j as y,jb as R,ka as B,la as _,lb as T,ma as $,md as pe,rd as fe,td as _e,v as S,va as C,wa as ee,xa as v,ya as te,yd as be,z as V,za as ne,zc as de}from"./chunk-OV2W53VT.mjs";import{a as d,b as L,d as z}from"./chunk-KYQQYI4M.mjs";function Te(a,r){if(a&1){let e=oe();g(0,"div",1)(1,"button",2),I("click",function(){Z(e);let n=M();return K(n.action())}),R(2),b()()}if(a&2){let e=M();_(2),T(" ",e.data.action," ")}}var Oe=["label"];function je(a,r){}var Ue=Math.pow(2,31)-1,k=class{_overlayRef;instance;containerInstance;_afterDismissed=new u;_afterOpened=new u;_onAction=new u;_durationTimeoutId;_dismissedByAction=!1;constructor(r,e){this._overlayRef=e,this.containerInstance=r,r._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(r){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(r,Ue))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}},Ce=new A("MatSnackBarData"),h=class{politeness="polite";announcementMessage="";viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition="center";verticalPosition="bottom"},Pe=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275dir=v({type:a,selectors:[["","matSnackBarLabel",""]],hostAttrs:[1,"mat-mdc-snack-bar-label","mdc-snackbar__label"]})}return a})(),Ne=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275dir=v({type:a,selectors:[["","matSnackBarActions",""]],hostAttrs:[1,"mat-mdc-snack-bar-actions","mdc-snackbar__actions"]})}return a})(),Fe=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275dir=v({type:a,selectors:[["","matSnackBarAction",""]],hostAttrs:[1,"mat-mdc-snack-bar-action","mdc-snackbar__action"]})}return a})(),Ie=(()=>{class a{snackBarRef=o(k);data=o(Ce);action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=C({type:a,selectors:[["simple-snack-bar"]],hostAttrs:[1,"mat-mdc-simple-snack-bar"],exportAs:["matSnackBar"],decls:3,vars:2,consts:[["matSnackBarLabel",""],["matSnackBarActions",""],["matButton","","matSnackBarAction","",3,"click"]],template:function(t,n){t&1&&(g(0,"div",0),R(1),b(),ie(2,Te,3,1,"div",1)),t&2&&(_(),T(" ",n.data.message,`
`),_(),re(n.hasAction?2:-1))},dependencies:[we,Pe,Ne,Fe],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})}return a})(),P="_mat-snack-bar-enter",N="_mat-snack-bar-exit",Le=(()=>{class a extends ve{_ngZone=o(Q);_elementRef=o(Y);_changeDetectorRef=o(me);_platform=o(ue);_animationsDisabled=U();snackBarConfig=o(h);_document=o(X);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=o(f);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new u;_onExit=new u;_onEnter=new u;_animationState="void";_live;_label;_role;_liveElementId=o(fe).getId("mat-snack-bar-container-live-");constructor(){super();let e=this.snackBarConfig;e.politeness==="assertive"&&!e.announcementMessage?this._live="assertive":e.politeness==="off"?this._live="off":this._live="polite",this._platform.FIREFOX&&(this._live==="polite"&&(this._role="status"),this._live==="assertive"&&(this._role="alert"))}attachComponentPortal(e){this._assertNotAttached();let t=this._portalOutlet.attachComponentPortal(e);return this._afterPortalAttached(),t}attachTemplatePortal(e){this._assertNotAttached();let t=this._portalOutlet.attachTemplatePortal(e);return this._afterPortalAttached(),t}attachDomPortal=e=>{this._assertNotAttached();let t=this._portalOutlet.attachDomPortal(e);return this._afterPortalAttached(),t};onAnimationEnd(e){e===N?this._completeExit():e===P&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState="visible",this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?B(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(P)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-snack-bar-fallback-visible"),this.onAnimationEnd(P)},200)))}exit(){return this._destroyed?p(void 0):(this._ngZone.run(()=>{this._animationState="hidden",this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute("mat-exit",""),clearTimeout(this._announceTimeoutId),this._animationsDisabled?B(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(N)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(N),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let e=this._elementRef.nativeElement,t=this.snackBarConfig.panelClass;t&&(Array.isArray(t)?t.forEach(s=>e.classList.add(s)):e.classList.add(t)),this._exposeToModals();let n=this._label.nativeElement,i="mdc-snackbar__label";n.classList.toggle(i,!n.querySelector(`.${i}`))}_exposeToModals(){let e=this._liveElementId,t=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let n=0;n<t.length;n++){let i=t[n],s=i.getAttribute("aria-owns");this._trackedModals.add(i),s?s.indexOf(e)===-1&&i.setAttribute("aria-owns",s+" "+e):i.setAttribute("aria-owns",e)}}_clearFromModals(){this._trackedModals.forEach(e=>{let t=e.getAttribute("aria-owns");if(t){let n=t.replace(this._liveElementId,"").trim();n.length>0?e.setAttribute("aria-owns",n):e.removeAttribute("aria-owns")}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let e=this._elementRef.nativeElement,t=e.querySelector("[aria-hidden]"),n=e.querySelector("[aria-live]");if(t&&n){let i=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&t.contains(document.activeElement)&&(i=document.activeElement),t.removeAttribute("aria-hidden"),n.appendChild(t),i?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=C({type:a,selectors:[["mat-snack-bar-container"]],viewQuery:function(t,n){if(t&1&&ce(j,7)(Oe,7),t&2){let i;D(i=E())&&(n._portalOutlet=i.first),D(i=E())&&(n._label=i.first)}},hostAttrs:[1,"mdc-snackbar","mat-mdc-snack-bar-container"],hostVars:6,hostBindings:function(t,n){t&1&&I("animationend",function(s){return n.onAnimationEnd(s.animationName)})("animationcancel",function(s){return n.onAnimationEnd(s.animationName)}),t&2&&le("mat-snack-bar-container-enter",n._animationState==="visible")("mat-snack-bar-container-exit",n._animationState==="hidden")("mat-snack-bar-container-animations-enabled",!n._animationsDisabled)},features:[te],decls:6,vars:3,consts:[["label",""],[1,"mdc-snackbar__surface","mat-mdc-snackbar-surface"],[1,"mat-mdc-snack-bar-label"],["aria-hidden","true"],["cdkPortalOutlet",""]],template:function(t,n){t&1&&(g(0,"div",1)(1,"div",2,0)(3,"div",3),ne(4,je,0,0,"ng-template",4),b(),se(5,"div"),b()()),t&2&&(_(5),ae("aria-live",n._live)("role",n._role)("id",n._liveElementId))},dependencies:[j],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--mat-snack-bar-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-snack-bar-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-snack-bar-container-color, var(--mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--mat-snack-bar-supporting-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-snack-bar-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-snack-bar-supporting-text-weight, var(--mat-sys-body-medium-weight));
  line-height: var(--mat-snack-bar-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--mat-snack-bar-button-color, var(--mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --mat-button-text-state-layer-color: currentColor;
  --mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2,changeDetection:1})}return a})(),ze=new A("mat-snack-bar-default-options",{providedIn:"root",factory:()=>new h}),Je=(()=>{class a{_live=o(pe);_injector=o(f);_breakpointObserver=o(he);_parentSnackBar=o(a,{optional:!0,skipSelf:!0});_defaultConfig=o(ze);_animationsDisabled=U();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=Ie;snackBarContainerComponent=Le;handsetCssClass="mat-mdc-snack-bar-handset";get _openedSnackBarRef(){let e=this._parentSnackBar;return e?e._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(e){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=e:this._snackBarRefAtThisLevel=e}openFromComponent(e,t){return this._attach(e,t)}openFromTemplate(e,t){return this._attach(e,t)}open(e,t="",n){let i=d(d({},this._defaultConfig),n);return i.data={message:e,action:t},i.announcementMessage===e&&(i.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,i)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(e,t){let n=t&&t.viewContainerRef&&t.viewContainerRef.injector,i=f.create({parent:n||this._injector,providers:[{provide:h,useValue:t}]}),s=new O(this.snackBarContainerComponent,t.viewContainerRef,i),c=e.attach(s);return c.instance.snackBarConfig=t,c.instance}_attach(e,t){let n=d(d(d({},new h),this._defaultConfig),t),i=this._createOverlay(n),s=this._attachSnackBarContainer(i,n),c=new k(s,i);if(e instanceof $){let l=new ke(e,null,{$implicit:n.data,snackBarRef:c});c.instance=s.attachTemplatePortal(l)}else{let l=this._createInjector(n,c),De=new O(e,void 0,l),Ee=s.attachComponentPortal(De);c.instance=Ee.instance}return this._breakpointObserver.observe(_e.HandsetPortrait).pipe(V(i.detachments())).subscribe(l=>{i.overlayElement.classList.toggle(this.handsetCssClass,l.matches)}),n.announcementMessage&&s._onAnnounce.subscribe(()=>{this._live.announce(n.announcementMessage,n.politeness)}),this._animateSnackBar(c,n),this._openedSnackBarRef=c,this._openedSnackBarRef}_animateSnackBar(e,t){e.afterDismissed().subscribe(()=>{this._openedSnackBarRef==e&&(this._openedSnackBarRef=null),t.announcementMessage&&this._live.clear()}),t.duration&&t.duration>0&&e.afterOpened().subscribe(()=>e._dismissAfter(t.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{e.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):e.containerInstance.enter()}_createOverlay(e){let t=new ye;t.direction=e.direction;let n=Se(this._injector),i=e.direction==="rtl",s=e.horizontalPosition==="left"||e.horizontalPosition==="start"&&!i||e.horizontalPosition==="end"&&i,c=!s&&e.horizontalPosition!=="center";return s?n.left("0"):c?n.right("0"):n.centerHorizontally(),e.verticalPosition==="top"?n.top("0"):n.bottom("0"),t.positionStrategy=n,t.disableAnimations=this._animationsDisabled,xe(this._injector,t)}_createInjector(e,t){let n=e&&e.viewContainerRef&&e.viewContainerRef.injector;return f.create({parent:n||this._injector,providers:[{provide:k,useValue:t},{provide:Ce,useValue:e.data}]})}static \u0275fac=function(t){return new(t||a)};static \u0275prov=G({token:a,factory:a.\u0275fac})}return a})();var ot=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275mod=ee({type:a});static \u0275inj=H({providers:[Je],imports:[Ae,ge,Be,Ie,be]})}return a})();var F=[{id:1,name:"Admin User",email:"admin@restaurant.com",password:"admin123",role:"admin"},{id:2,name:"John Doe",email:"john@example.com",password:"john123",role:"customer",addresses:[{id:1,label:"Home",street:"123 MG Road",city:"Mumbai",pincode:"400001",isDefault:!0}]}],Me=class a{constructor(r,e){this.router=r;this.platformId=e;this.currentUserSubject.next(this.getUserFromStorage())}router;platformId;TOKEN_EXPIRY=10080*60*1e3;currentUserSubject=new J(null);currentUser$=this.currentUserSubject.asObservable();getUserFromStorage(){if(!m(this.platformId))return null;let r=localStorage.getItem("currentUser");try{return r?JSON.parse(r):null}catch{return null}}get currentUser(){return this.currentUserSubject.value}get isLoggedIn(){if(!m(this.platformId))return!1;let r=localStorage.getItem("token");if(!r||!this.currentUserSubject.value)return!1;try{return JSON.parse(atob(r)).exp<Date.now()?(this.logout(),!1):!0}catch{return!1}}get isAdmin(){return this.currentUser?.role==="admin"}login(r){let t=this.getUsers().find(l=>l.email.toLowerCase()===r.email.toLowerCase()&&l.password===r.password);if(!t)return y(()=>new Error("Invalid email or password"));let c=t,{password:n}=c,i=z(c,["password"]),s=btoa(JSON.stringify({userId:i.id,role:i.role,exp:Date.now()+this.TOKEN_EXPIRY}));return p({user:i,token:s}).pipe(S(500),x(l=>{m(this.platformId)&&(localStorage.setItem("token",l.token),localStorage.setItem("currentUser",JSON.stringify(l.user))),this.currentUserSubject.next(l.user)}))}register(r){let e=this.getUsers();if(e.find(s=>s.email.toLowerCase()===r.email.toLowerCase()))return y(()=>new Error("Email already registered"));let n={id:e.length+1,name:r.name,email:r.email,phone:r.phone,role:"customer",addresses:[]};e.push(L(d({},n),{password:r.password})),this.saveUsers(e);let i=btoa(JSON.stringify({userId:n.id,role:n.role,exp:Date.now()+this.TOKEN_EXPIRY}));return p({user:n,token:i}).pipe(S(500),x(s=>{m(this.platformId)&&(localStorage.setItem("token",s.token),localStorage.setItem("currentUser",JSON.stringify(s.user))),this.currentUserSubject.next(s.user)}))}logout(){m(this.platformId)&&(localStorage.removeItem("token"),localStorage.removeItem("currentUser")),this.currentUserSubject.next(null),this.router.navigate(["/auth/login"])}getToken(){if(!m(this.platformId))return null;let r=localStorage.getItem("token");if(!r)return null;try{return JSON.parse(atob(r)).exp<Date.now()?(this.logout(),null):r}catch{return null}}getUsers(){if(!m(this.platformId))return F;let r=localStorage.getItem("users");return r?JSON.parse(r):(localStorage.setItem("users",JSON.stringify(F)),F)}saveUsers(r){m(this.platformId)&&localStorage.setItem("users",JSON.stringify(r))}static \u0275fac=function(e){return new(e||a)(w(de),w(W))};static \u0275prov=q({token:a,factory:a.\u0275fac,providedIn:"root"})};export{Je as a,ot as b,Me as c};
