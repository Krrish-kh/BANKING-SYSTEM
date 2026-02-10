// Simple demo script to update metrics periodically
function fmt(n){return n.toLocaleString()}
function setMetrics(){
  const balance = (Math.random()*90000 + 1000)|0
  const tx = (Math.random()*1200)|0
  const users = (Math.random()*800 + 20)|0
  document.getElementById('metric-balance').textContent = '$' + fmt(balance)
  document.getElementById('metric-tx').textContent = fmt(tx)
  document.getElementById('metric-users').textContent = fmt(users)
}
setMetrics()
setInterval(setMetrics,2000)

// Simple interactive fallback: when clicking placeholder, rotate values
document.addEventListener('DOMContentLoaded',()=>{
  const placeholder = document.querySelector('.chart-placeholder')
  if(placeholder) placeholder.addEventListener('click',()=>{setMetrics(); placeholder.textContent = 'Refreshed'; setTimeout(()=>placeholder.textContent='Chart / widgets go here',1200)})
})
