var e=document.getElementById("thumbs"),t=document.getElementById("largeImg");e.addEventListener("click",function(){var n=event.target.closest("a");if(n&&e.contains(n)){event.preventDefault();var a=n.href;t.src=a,t.alt=n.title||"image"}});
//# sourceMappingURL=index.53ceaec8.js.map
