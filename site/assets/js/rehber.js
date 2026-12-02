// Geniş ekranda bölüm dizini açık başlar. Dar ekranda önce metin görünür.
const rehberDizini = document.querySelector('.rehber-toc details');
if (rehberDizini) {
  const genisEkran = window.matchMedia('(min-width: 960px)');
  const yerlesimiUygula = () => { rehberDizini.open = genisEkran.matches; };
  yerlesimiUygula();
  genisEkran.addEventListener('change', yerlesimiUygula);

  rehberDizini.addEventListener('click', (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || genisEkran.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

    const hedef = document.getElementById(link.hash.slice(1));
    if (!hedef) return;
    rehberDizini.open = false;
    hedef.tabIndex = -1;
    hedef.focus({ preventScroll: true });
  });
}
