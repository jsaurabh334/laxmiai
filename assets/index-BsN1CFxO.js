import{i as g,r as R,a as m,x as s}from"./state-BV5IX3xu.js";import{F as _,H as O,I as j,e as w,r as y,f as v,x as k,O as a,o as P}from"./index-WpBPbB8z.js";import{n as U,c as f}from"./index-BDCdBqC8.js";import{o as T}from"./if-defined-C6u9jdvz.js";import{e as L,n as E}from"./ref-CPhbF5dY.js";import{R as W}from"./ConstantsUtil-Dmg8YACJ.js";const u=_({isLegalCheckboxChecked:!1}),d={state:u,subscribe(n){return j(u,()=>n(u))},subscribeKey(n,e){return O(u,n,e)},setIsLegalCheckboxChecked(n){u.isLegalCheckboxChecked=n}},B=w`
  label {
    display: flex;
    align-items: center;
    cursor: pointer;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;
    user-select: none;
    column-gap: var(--wui-spacing-1xs);
  }

  label > input[type='checkbox'] {
    height: 0;
    width: 0;
    opacity: 0;
    pointer-events: none;
    position: absolute;
  }

  label > span {
    width: var(--wui-spacing-xl);
    height: var(--wui-spacing-xl);
    min-width: var(--wui-spacing-xl);
    min-height: var(--wui-spacing-xl);
    border-radius: var(--wui-border-radius-3xs);
    border-width: 1px;
    border-style: solid;
    border-color: var(--wui-color-gray-glass-010);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background-color var(--wui-ease-out-power-1) var(--wui-duration-lg);
    will-change: background-color;
  }

  label > span:hover,
  label > input[type='checkbox']:focus-visible + span {
    background-color: var(--wui-color-gray-glass-010);
  }

  label input[type='checkbox']:checked + span {
    background-color: var(--wui-color-blue-base-90);
  }

  label > span > wui-icon {
    opacity: 0;
    transition: opacity var(--wui-ease-out-power-1) var(--wui-duration-lg);
    will-change: opacity;
  }

  label > input[type='checkbox']:checked + span wui-icon {
    opacity: 1;
  }
`;var C=function(n,e,r,i){var o=arguments.length,t=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,c;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(n,e,r,i);else for(var l=n.length-1;l>=0;l--)(c=n[l])&&(t=(o<3?c(t):o>3?c(e,r,t):c(e,r))||t);return o>3&&t&&Object.defineProperty(e,r,t),t};let p=class extends v{constructor(){super(...arguments),this.inputElementRef=L(),this.checked=void 0}render(){return k`
      <label>
        <input
          ${E(this.inputElementRef)}
          ?checked=${T(this.checked)}
          type="checkbox"
          @change=${this.dispatchChangeEvent}
        />
        <span>
          <wui-icon name="checkmarkBold" color="inverse-100" size="xxs"></wui-icon>
        </span>
        <slot></slot>
      </label>
    `}dispatchChangeEvent(){var e;this.dispatchEvent(new CustomEvent("checkboxChange",{detail:(e=this.inputElementRef.value)==null?void 0:e.checked,bubbles:!0,composed:!0}))}};p.styles=[y,B];C([U({type:Boolean})],p.prototype,"checked",void 0);p=C([f("wui-checkbox")],p);const D=g`
  :host {
    display: flex;
    align-items: center;
    justify-content: center;
  }
  wui-checkbox {
    padding: var(--wui-spacing-s);
  }
  a {
    text-decoration: none;
    color: var(--wui-color-fg-150);
    font-weight: 500;
  }
`;var $=function(n,e,r,i){var o=arguments.length,t=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,c;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(n,e,r,i);else for(var l=n.length-1;l>=0;l--)(c=n[l])&&(t=(o<3?c(t):o>3?c(e,r,t):c(e,r))||t);return o>3&&t&&Object.defineProperty(e,r,t),t};let h=class extends m{constructor(){super(),this.unsubscribe=[],this.checked=d.state.isLegalCheckboxChecked,this.unsubscribe.push(d.subscribeKey("isLegalCheckboxChecked",e=>{this.checked=e}))}disconnectedCallback(){this.unsubscribe.forEach(e=>e())}render(){var o;const{termsConditionsUrl:e,privacyPolicyUrl:r}=a.state,i=(o=a.state.features)==null?void 0:o.legalCheckbox;return!e&&!r||!i?null:s`
      <wui-checkbox
        ?checked=${this.checked}
        @checkboxChange=${this.onCheckboxChange.bind(this)}
        data-testid="wui-checkbox"
      >
        <wui-text color="fg-250" variant="small-400" align="left">
          I agree to our ${this.termsTemplate()} ${this.andTemplate()} ${this.privacyTemplate()}
        </wui-text>
      </wui-checkbox>
    `}andTemplate(){const{termsConditionsUrl:e,privacyPolicyUrl:r}=a.state;return e&&r?"and":""}termsTemplate(){const{termsConditionsUrl:e}=a.state;return e?s`<a rel="noreferrer" target="_blank" href=${e}>terms of service</a>`:null}privacyTemplate(){const{privacyPolicyUrl:e}=a.state;return e?s`<a rel="noreferrer" target="_blank" href=${e}>privacy policy</a>`:null}onCheckboxChange(){d.setIsLegalCheckboxChecked(!this.checked)}};h.styles=[D];$([R()],h.prototype,"checked",void 0);h=$([f("w3m-legal-checkbox")],h);const I=w`
  .reown-logo {
    height: var(--wui-spacing-xxl);
  }

  a {
    text-decoration: none;
    cursor: pointer;
  }

  a:hover {
    opacity: 0.9;
  }
`;var S=function(n,e,r,i){var o=arguments.length,t=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,c;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(n,e,r,i);else for(var l=n.length-1;l>=0;l--)(c=n[l])&&(t=(o<3?c(t):o>3?c(e,r,t):c(e,r))||t);return o>3&&t&&Object.defineProperty(e,r,t),t};let b=class extends v{render(){return k`
      <a href=${W} rel="noreferrer" target="_blank" style="text-decoration: none;">
        <wui-flex
          justifyContent="center"
          alignItems="center"
          gap="xs"
          .padding=${["0","0","l","0"]}
        >
          <wui-text variant="small-500" color="fg-100"> UX by </wui-text>
          <wui-icon name="reown" size="xxxl" class="reown-logo"></wui-icon>
        </wui-flex>
      </a>
    `}};b.styles=[y,P,I];b=S([f("wui-ux-by-reown")],b);const z=g`
  :host > wui-flex {
    background-color: var(--wui-color-gray-glass-005);
    margin-top: var(--wui-spacing-s);
  }

  a {
    text-decoration: none;
    color: var(--wui-color-fg-175);
    font-weight: 500;
  }
`;var F=function(n,e,r,i){var o=arguments.length,t=o<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,r):i,c;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")t=Reflect.decorate(n,e,r,i);else for(var l=n.length-1;l>=0;l--)(c=n[l])&&(t=(o<3?c(t):o>3?c(e,r,t):c(e,r))||t);return o>3&&t&&Object.defineProperty(e,r,t),t};let x=class extends m{render(){var o;const{termsConditionsUrl:e,privacyPolicyUrl:r}=a.state,i=(o=a.state.features)==null?void 0:o.legalCheckbox;return!e&&!r||i?null:s`
      <wui-flex flexDirection="column">
        <wui-flex .padding=${["m","s","s","s"]} justifyContent="center">
          <wui-text color="fg-250" variant="small-400" align="center">
            By connecting your wallet, you agree to our <br />
            ${this.termsTemplate()} ${this.andTemplate()} ${this.privacyTemplate()}
          </wui-text>
        </wui-flex>
        <wui-ux-by-reown></wui-ux-by-reown>
      </wui-flex>
    `}andTemplate(){const{termsConditionsUrl:e,privacyPolicyUrl:r}=a.state;return e&&r?"and":""}termsTemplate(){const{termsConditionsUrl:e}=a.state;return e?s`<a href=${e}>Terms of Service</a>`:null}privacyTemplate(){const{privacyPolicyUrl:e}=a.state;return e?s`<a href=${e}>Privacy Policy</a>`:null}};x.styles=[z];x=F([f("w3m-legal-footer")],x);export{d as O};
