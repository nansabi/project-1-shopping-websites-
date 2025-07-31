
var sidenavbar = document.querySelector(".side-navbar")
function show(){
    sidenavbar.style. left = "0%"
}
function closenavbar(){
    sidenavbar.style. left = "-80%"
}
  // Fade in when page loads
  window.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
  });

  // Fade out when clicking any internal link
  document.querySelectorAll('a[href]').forEach(link => {
    const url = link.getAttribute('href');
    if (url && !url.startsWith('#') && !url.startsWith('mailto') && !url.startsWith('javascript')) {
      link.addEventListener('click', function(e) {
        e.preventDefault();
        const href = this.getAttribute('href');
        document.body.classList.remove("loaded");
        setTimeout(() => {
          window.location.href = href;
        }, 500); // match with CSS transition
      });
    }
  });
