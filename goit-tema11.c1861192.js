const timeEl=document.querySelector(".time");let seconds=3600,alertShown=!1;const id=setInterval(()=>{timeEl.textContent=seconds-=60,seconds<=1800&&!alertShown&&(alert("Залишилось менше половини часу!"),alertShown=!0),seconds<=0&&(clearInterval(id),timeEl.textContent=0)},100);
//# sourceMappingURL=goit-tema11.c1861192.js.map
