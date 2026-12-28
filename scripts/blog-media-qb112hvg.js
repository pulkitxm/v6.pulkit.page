function o(e){return!(e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey)}function r(e,i,n=!1){e.addEventListener("keydown",(t)=>{if(t.key!=="ArrowLeft"&&t.key!=="ArrowRight")return;t.preventDefault(),i(t.key==="ArrowLeft"?-1:1)},n)}
export{o,r};
