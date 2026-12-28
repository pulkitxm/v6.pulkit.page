function o(r){return!(r.defaultPrevented||r.button!==0||r.metaKey||r.ctrlKey)}function i(r,t,n=!1){r.addEventListener("keydown",(e)=>{if(e.key!=="ArrowLeft"&&e.key!=="ArrowRight")return;e.preventDefault(),t(e.key==="ArrowLeft"?-1:1)},n)}
export{o,i};
