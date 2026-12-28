function t(o,s,i){for(let l of document.querySelectorAll(o))if(l instanceof s)i(l)}function r(o,s,i){return[...o.querySelectorAll(s)].filter((l)=>l instanceof i)}function e(o,s,i){let l=o.querySelector(s);return l instanceof i?l:void 0}function n(o,s,i){let l=e(o,s,i);if(!l)throw Error(`Missing ${s}`);return l}
export{t,r,e,n};
