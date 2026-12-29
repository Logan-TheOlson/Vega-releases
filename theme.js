// Dark is the default; the choice is kept on this computer. Loaded in <head> so a light visitor never sees a dark flash.
(function () {
  var root = document.documentElement;
  var light = false;
  try { light = localStorage.getItem('vega-theme') === 'light'; } catch (e) {}
  if (light) root.dataset.theme = 'light';

  // Each screenshot has a "-light" twin beside it.
  function swap() {
    var images = [].slice.call(document.querySelectorAll('img[src^="media/"]'));
    return Promise.all(images.map(function (img) {
      var src = img.getAttribute('src').replace(/(-light)?\.webp$/, light ? '-light.webp' : '.webp');
      if (src === img.getAttribute('src')) return null;
      img.loading = 'eager';
      img.src = src;
      return img.decode().catch(function () {});
    }));
  }

  document.addEventListener('DOMContentLoaded', function () {
    var button = document.querySelector('.theme');
    function label() {
      if (button) button.querySelector('span').textContent = light ? 'Dark mode' : 'Light mode';
    }
    function apply() {
      if (light) root.dataset.theme = 'light';
      else delete root.dataset.theme;
      label();
      return swap();
    }
    label();
    swap();
    if (!button) return;
    button.hidden = false;
    button.addEventListener('click', function () {
      light = !light;
      try { localStorage.setItem('vega-theme', light ? 'light' : 'dark'); } catch (e) {}
      var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (still || !document.startViewTransition) apply();
      else document.startViewTransition(apply);
    });
  });
})();
