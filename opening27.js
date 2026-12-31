document.querySelector('[data-question]').textContent=scenarios[roundIndex(byDate().week,0)][1];
function refreshOpening(){
 if(!document.hidden)document.querySelector('[data-question]').textContent=scenarios[roundIndex(byDate().week,0)][1]
}
setInterval(refreshOpening,15000)
document.addEventListener('visibilitychange',refreshOpening)
