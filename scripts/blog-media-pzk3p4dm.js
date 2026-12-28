function t(s,r,o){for(let l of document.querySelectorAll(s))if(l instanceof r)o(l)}function i(s,r,o){return[...s.querySelectorAll(r)].filter((l)=>l instanceof o)}function e(s,r,o){let l=s.querySelector(r);return l instanceof o?l:void 0}function n(s,r,o){let l=e(s,r,o);if(!l)throw Error(`Missing ${r}`);return l}
export{t,i,e,n};
