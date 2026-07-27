// ドロワーメニュー開閉
// -------------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  const drawerIcon = document.querySelector("#js-drawer-button");
  const drawerContent = document.querySelector("#js-drawer-content");

  if (drawerIcon && drawerContent) {
    let resizeTimer;

    // ドロワー開閉
    drawerIcon.addEventListener("click", (e) => {
      e.preventDefault();

      drawerIcon.classList.toggle("is-checked");
      drawerContent.classList.toggle("is-checked");
      document.body.classList.toggle("is-fixed");
    });

    // SPドロワーメニュー内リンククリックで閉じる
    document
      .querySelectorAll('#js-drawer-content a[href^="#"]')
      .forEach((link) => {
        link.addEventListener("click", () => {
          drawerIcon.classList.remove("is-checked");
          drawerContent.classList.remove("is-checked");
          document.body.classList.remove("is-fixed");
        });
      });

    // リサイズ時
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768) {
        document.body.classList.add("is-resizing");
        drawerIcon.classList.remove("is-checked");
        drawerContent.classList.remove("is-checked");
        document.body.classList.remove("is-fixed");

        clearTimeout(resizeTimer);

        resizeTimer = setTimeout(() => {
          document.body.classList.remove("is-resizing");
        }, 100);
      }
    });
  }
});


// -------------------------------------------------------------
// タブ
// -------------------------------------------------------------
(() => {
  if (!document.querySelector('.p-news__tab-list')) return;

  const tabLinks = document.querySelectorAll('.p-news__tab-list a');
  const tabItems = document.querySelectorAll('.p-news__tab-item');
  const areas = document.querySelectorAll('.p-news__area');

  function activateTab(hash, { updateUrl = false } = {}) {
    if (!hash) return;
    const activeArea = document.querySelector(hash);
    const activeLink = document.querySelector(`.p-news__tab-list a[href="${hash}"]`);
    if (!activeArea || !activeLink) return;

    tabItems.forEach(item => item.classList.remove('active'));
    activeLink.parentElement.classList.add('active');

    areas.forEach(area => {
      area.setAttribute('hidden', true);
      area.classList.remove('is-active');
    });

    activeArea.removeAttribute('hidden');
    activeArea.classList.add('is-active');

    if (updateUrl) history.pushState(null, '', hash);
  }

  tabLinks.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      activateTab(link.getAttribute('href'), { updateUrl: true });
    });
  });

  window.addEventListener('load', () => {
    activateTab(location.hash || '#tab-news');
  });

  window.addEventListener('hashchange', () => {
    activateTab(location.hash || '#tab-news');
  });
})();


// -------------------------------------------------------------
// aboutページ ラインアニメーション
// -------------------------------------------------------------
const ScrollTimelineAnime = () => {
  const scroll = window.pageYOffset || document.documentElement.scrollTop;
  const windowHeight = window.innerHeight;
  const startPoint = 300;

  const currentViewBottom = scroll + windowHeight - startPoint;

  document.querySelectorAll('.p-flow__item').forEach((item) => {
    const line = item.querySelector('.p-flow__line');
    if (!line) return;

    const rect = item.getBoundingClientRect();
    const elemPos = rect.top + scroll;
    const hHalf = item.offsetHeight / 2;

    if (currentViewBottom >= elemPos) {
      let percent = (currentViewBottom - elemPos) / hHalf * 100;

      if (percent >= 100) {
        percent = 100;
      }

      line.style.height = `${Math.max(0, percent)}%`;
    }else {
      line.style.height = '0%';
    }
  });
};

window.addEventListener('scroll', ScrollTimelineAnime);
window.addEventListener('load', ScrollTimelineAnime);


// -------------------------------------------------------------
// トップへ戻るボタン
// -------------------------------------------------------------
const toTop = document.querySelector("#js-to-top");
window.addEventListener("scroll", function () {
  if (100 < window.scrollY) {
    toTop.classList.add("is-show");
  } else {
    toTop.classList.remove("is-show");
  }
});


// -------------------------------------------------------------
// フェードインアニメーション AOS.js
// -------------------------------------------------------------
if (window.AOS) {
  AOS.init({
    once: true,
    duration: 1000,
    easing: 'ease-out-cubic',
  });
}