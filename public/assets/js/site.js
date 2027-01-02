(function () {
  "use strict";

  var METRIKA_ID = Number(document.documentElement.getAttribute("data-ym-id") || "0");
  var YANDEX_ORG_ID = document.documentElement.getAttribute("data-yandex-org") || "227400604591";

  var TERRITORY_OBJECTS = {
    "1": {
      badge: "Объект №\u00A01",
      title: "Въездная группа «Бриз»",
      desc: "Главные ворота базы с\u00A0круглогодичным асфальтовым подъездом от\u00A0Самары (около 30\u00A0минут в\u00A0пути).",
      ctaText: "Как добраться",
      ctaHref: "/contacts"
    },
    "2": {
      badge: "Объект №\u00A02",
      title: "Парковка для\u00A0гостей",
      desc: "Бесплатная охраняемая парковка сразу за\u00A0воротами 1-й\u00A0очереди и\u00A0отдельная парковка у\u00A0больших барнхаусов.",
      ctaText: "Схема проезда",
      ctaHref: "/contacts"
    },
    "3": {
      badge: "Объект №\u00A03",
      title: "Ресепшн и\u00A0кафе",
      desc: "Администрация базы работает ежедневно с\u00A009:00\u00A0до\u00A021:00: заселение, выдача инвентаря и\u00A0уютное кафе с\u00A0завтраками.",
      ctaText: "Контакты базы",
      ctaHref: "/contacts"
    },
    "4": {
      badge: "Объект №\u00A04",
      title: "Коттеджи «Барн-Хаус», 70",
      desc: "Восемь тёплых барнхаусов (70\u00A0м², 4+1\u00A0места) в\u00A0одну линию вдоль береговой тропы с\u00A0панорамной гостиной и\u00A0террасой.",
      ctaText: "Перейти к\u00A0Барн\u00A070",
      ctaHref: "/barn-70"
    },
    "5": {
      badge: "Объект №\u00A05",
      title: "Коттеджи «Барн-хаус», 130",
      desc: "Пять двухэтажных домов (130\u00A0м², 6+2\u00A0места) с\u00A0дровяным камином, 3\u00A0спальнями, 2\u00A0санузлами, перголой и\u00A0мангальной зоной.",
      ctaText: "Перейти к\u00A0Барн\u00A0130",
      ctaHref: "/barn-130"
    },
    "6": {
      badge: "Объект №\u00A06",
      title: "Баня и\u00A0сибирский чан",
      desc: "Горячее парение под\u00A0открытым небом на\u00A0берегу протоки: русская баня на\u00A0дровах и\u00A0чан с\u00A0пихтой и\u00A0цитрусами.",
      ctaText: "О\u00A0бане и\u00A0чане",
      ctaHref: "/banya-i-chan"
    },
    "7": {
      badge: "Объект №\u00A07",
      title: "Спуск к\u00A0реке и\u00A0пирс",
      desc: "Оборудованный спуск к\u00A0тихой волжской протоке и\u00A0деревянный пирс для\u00A0старта SUP-бордов и\u00A0утренней рыбалки.",
      ctaText: "Услуги и\u00A0прокат",
      ctaHref: "/services"
    },
    "8": {
      badge: "Объект №\u00A08",
      title: "Детская площадка",
      desc: "Игровые зоны для\u00A0детей в\u00A0обеих очередях базы — рядом с\u00A0ресепшном и\u00A0на\u00A0территории больших барнхаусов.",
      ctaText: "Смотреть фото",
      ctaHref: "/photogallery"
    },
    "9": {
      badge: "Объект №\u00A09",
      title: "Летний бассейн",
      desc: "Открытый летний бассейн с\u00A0зоной отдыха и\u00A0шезлонгами на\u00A0берегу протоки.",
      ctaText: "Услуги и\u00A0прокат",
      ctaHref: "/services"
    },
    "10": {
      badge: "Объект №\u00A010",
      title: "Переход к\u00A0озеру и\u00A0парку",
      desc: "Прогулочная дорожка по\u00A0плотине, соединяющая жилую территорию с\u00A0озером и\u00A0новой прогулочной зоной.",
      ctaText: "Смотреть фото",
      ctaHref: "/photogallery"
    },
    "11": {
      badge: "Объект №\u00A011",
      title: "Подвесной мостик у\u00A0озера",
      desc: "Живописный деревянный подвесной мостик через залив природного озера — любимая точка для\u00A0прогулок и\u00A0фото.",
      ctaText: "Смотреть фото",
      ctaHref: "/photogallery"
    },
    "12": {
      badge: "Объект №\u00A012",
      title: "Природное озеро",
      desc: "Тихое лесное озеро в\u00A0окружении сосен и\u00A0елей в\u00A0паре минут пешком от\u00A0коттеджей.",
      ctaText: "Смотреть фото",
      ctaHref: "/photogallery"
    },
    "13": {
      badge: "Объект №\u00A013",
      title: "Шатёр «Звезда»",
      desc: "Светлый шатёр на\u00A0берегу озера для\u00A0камерных летних мероприятий, праздников и\u00A0ужинов на\u00A0природе.",
      ctaText: "Услуги базы",
      ctaHref: "/services"
    },
    "14": {
      badge: "Объект №\u00A014",
      title: "Костровая зона",
      desc: "Оборудованный очаг со\u00A0скамейками по\u00A0кругу на\u00A0тихой поляне у\u00A0озера для\u00A0вечерних посиделок под\u00A0звёздами.",
      ctaText: "Услуги базы",
      ctaHref: "/services"
    },
    "15": {
      badge: "Объект №\u00A015",
      title: "Каток / волейбольная площадка",
      desc: "Зимой — расчищенный открытый каток с\u00A0прокатом коньков, летом — площадка для\u00A0волейбола и\u00A0игр.",
      ctaText: "Зимний прокат",
      ctaHref: "/services"
    },
    "16": {
      badge: "Объект №\u00A016",
      title: "Прогулочные тропы и\u00A0лес",
      desc: "Спокойные прогулочные маршруты по\u00A0новой территории и\u00A0хвойному лесу 81-го\u00A0квартала лесничества.",
      ctaText: "Зимний прокат",
      ctaHref: "/services"
    },
    "17": {
      badge: "Объект №\u00A017",
      title: "Причал для\u00A0лодок и\u00A0катеров",
      desc: "Оборудованный водный подход и\u00A0причал со\u00A0стороны волжской протоки у\u00A02-й\u00A0очереди коттеджей.",
      ctaText: "Контакты базы",
      ctaHref: "/contacts"
    }
  };

  function reachGoal(goalName, params) {
    try {
      if (METRIKA_ID && typeof window.ym === "function") {
        window.ym(METRIKA_ID, "reachGoal", goalName, params || {});
      }
    } catch (e) {}
  }

  (function captureUtm() {
    try {
      var sp = new URLSearchParams(window.location.search);
      var keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "yclid", "fbclid"];
      var stored = {};
      var hasAny = false;
      keys.forEach(function (k) {
        var v = sp.get(k);
        if (v) { stored[k] = v; hasAny = true; }
      });
      if (hasAny) sessionStorage.setItem("briz_utm", JSON.stringify(stored));
    } catch (e) {}
  })();

  function formatDateISO(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  function getDefaultDates() {
    var now = new Date();
    var todayIso = formatDateISO(now);
    var checkin;
    // В период новогодних и рождественских каникул подставляем ближайшие даты (завтра + 2 ночи)
    if (todayIso >= "2026-12-31" && todayIso <= "2027-01-06") {
      checkin = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    } else {
      var day = now.getDay();
      var daysUntilFri = (5 - day + 7) % 7;
      if (daysUntilFri === 0) daysUntilFri = 7;
      checkin = new Date(now.getFullYear(), now.getMonth(), now.getDate() + daysUntilFri);
    }
    var checkout = new Date(checkin.getFullYear(), checkin.getMonth(), checkin.getDate() + 2);
    return { arrival: formatDateISO(checkin), departure: formatDateISO(checkout) };
  }

  function initBookingForms() {
    var defaults = getDefaultDates();
    document.querySelectorAll(".js-booking-redirect-form").forEach(function (form) {
      var arrivalInput = form.querySelector('input[name="arrival"]');
      var departureInput = form.querySelector('input[name="departure"]');
      var adultsSelect = form.querySelector('select[name="adults"]');
      var roomSelect = form.querySelector('[name="room-type"]');

      if (arrivalInput && !arrivalInput.value) arrivalInput.value = defaults.arrival;
      if (departureInput && !departureInput.value) departureInput.value = defaults.departure;

      [arrivalInput, departureInput].forEach(function (inp) {
        if (!inp) return;
        inp.addEventListener("click", function () {
          if (typeof inp.showPicker === "function") {
            try { inp.showPicker(); } catch (e) {}
          }
        });
      });

      if (arrivalInput && departureInput) {
        arrivalInput.addEventListener("change", function () {
          if (arrivalInput.value && departureInput.value && departureInput.value <= arrivalInput.value) {
            var d = new Date(arrivalInput.value + "T12:00:00");
            d.setDate(d.getDate() + 2);
            departureInput.value = formatDateISO(d);
          }
        });
      }

      if (adultsSelect && roomSelect && roomSelect.tagName === "SELECT") {
        adultsSelect.addEventListener("change", function () {
          if (Number(adultsSelect.value) > 5) {
            roomSelect.value = "254820";
          }
        });
      }

      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var params = new URLSearchParams();
        if (arrivalInput && arrivalInput.value) {
          params.set("date", arrivalInput.value);
          if (departureInput && departureInput.value) {
            var d1 = new Date(arrivalInput.value + "T12:00:00");
            var d2 = new Date(departureInput.value + "T12:00:00");
            var nights = Math.max(1, Math.round((d2.getTime() - d1.getTime()) / 86400000));
            params.set("nights", String(nights));
          }
        }
        var adultsNum = adultsSelect && adultsSelect.value ? Number(adultsSelect.value) || 2 : 2;
        if (adultsSelect && adultsSelect.value) params.set("adults", adultsSelect.value);
        var resolvedRoomType = roomSelect && roomSelect.value
          ? roomSelect.value
          : (adultsNum > 5 ? "254820" : "254819");
        params.set("room-type", resolvedRoomType);

        reachGoal("dates_search");
        reachGoal("booking_open");
        window.location.href = "/booking?" + params.toString();
      });
    });
  }

  // Адаптивное фоновое видео на главной (с добавлением is-ready для плавного проявления)
  function initHeroVideo() {
    var video = document.getElementById("heroVideo");
    if (!video) return;
    var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    function markReady() {
      video.classList.add("is-ready");
    }

    video.addEventListener("playing", markReady);
    video.addEventListener("canplay", markReady);

    function loadSource() {
      var isMobile = window.innerWidth <= 767;
      var target = isMobile ? "mobile" : "desktop";
      if (video.getAttribute("data-variant") === target) return;
      video.setAttribute("data-variant", target);
      video.classList.remove("is-ready");
      var base = isMobile ? "/assets/videos/hero-mobile" : "/assets/videos/hero-desktop";
      video.innerHTML =
        '<source src="' + base + '.webm?v=3" type="video/webm">' +
        '<source src="' + base + '.mp4?v=3" type="video/mp4">';
      video.muted = true;
      video.defaultMuted = true;
      video.playsInline = true;
      video.load();
      var p = video.play();
      if (p && typeof p.catch === "function") p.catch(function () {});
    }

    loadSource();
    window.addEventListener("resize", loadSource, { passive: true });
  }

  function initYandexReviews() {
    var slot = document.getElementById("yandexReviewsSlot");
    if (!slot || slot.querySelector("iframe")) return;
    slot.innerHTML =
      '<iframe class="yandex-live-iframe" title="Отзывы гостей на Яндекс Картах" src="https://yandex.ru/maps-reviews-widget/' +
      encodeURIComponent(YANDEX_ORG_ID) +
      '?comments"></iframe>';
  }

  function initHeaderAndScroll() {
    var header = document.getElementById("siteHeader");
    var heroSection = document.getElementById("heroSection");
    var bookingBar = document.getElementById("heroBookingBar");
    var bookingSlot = document.getElementById("heroBookingSlot");
    var dockSpacer = document.getElementById("bookingDockSpacer");
    var mobileJump = document.getElementById("mobileJumpBooking");
    var mobileBooking = document.getElementById("mobile-booking");

    function onScroll() {
      var y = window.scrollY || window.pageYOffset || 0;
      if (header) header.classList.toggle("is-scrolled", y > 60);

      if (bookingBar && bookingSlot) {
        if (window.innerWidth >= 1024) {
          var barHeight = bookingBar.offsetHeight;
          if (barHeight > 0) {
            if (!bookingBar.classList.contains("is-pinned") && !bookingBar.classList.contains("is-docked")) {
              bookingSlot.style.minHeight = barHeight + "px";
            }
            if (dockSpacer) {
              dockSpacer.style.minHeight = barHeight + "px";
            }
          }

          var slotRect = bookingSlot.getBoundingClientRect();
          var pastHeroSlot = slotRect.bottom <= window.innerHeight - 18;
          var shouldDock = false;

          if (pastHeroSlot && dockSpacer && heroSection) {
            var dockRect = dockSpacer.getBoundingClientRect();
            if (dockRect.bottom <= window.innerHeight - 18) {
              shouldDock = true;
              var heroRect = heroSection.getBoundingClientRect();
              bookingBar.style.top = Math.round(dockRect.top - heroRect.top) + "px";
            }
          }

          if (!shouldDock) {
            bookingBar.style.top = "";
          }

          bookingBar.classList.toggle("is-pinned", pastHeroSlot && !shouldDock);
          bookingBar.classList.toggle("is-docked", shouldDock);
        } else {
          bookingBar.classList.remove("is-pinned", "is-docked");
          bookingBar.style.top = "";
          bookingSlot.style.minHeight = "";
          if (dockSpacer) dockSpacer.style.minHeight = "";
        }
      }

      if (mobileJump && mobileBooking && window.innerWidth < 1024) {
        var mbRect = mobileBooking.getBoundingClientRect();
        mobileJump.classList.toggle("is-visible", mbRect.bottom < 72);
      }
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    document.querySelectorAll(".faq-item").forEach(function (faq) {
      faq.addEventListener("toggle", onScroll);
    });
    onScroll();

    var burgerBtn = document.getElementById("burgerBtn");
    var drawer = document.getElementById("mobileDrawer");
    var closeBtn = document.getElementById("drawerCloseBtn");

    function setDrawer(open) {
      if (!drawer) return;
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", open ? "false" : "true");
      if (burgerBtn) burgerBtn.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    }

    if (burgerBtn) burgerBtn.addEventListener("click", function () { setDrawer(true); });
    if (closeBtn) closeBtn.addEventListener("click", function () { setDrawer(false); });
    if (drawer) {
      drawer.addEventListener("click", function (e) { if (e.target === drawer) setDrawer(false); });
      drawer.querySelectorAll("a").forEach(function (a) {
        a.addEventListener("click", function () { setDrawer(false); });
      });
    }
  }

  // Слайдеры карточек домов (1-в-1 с оригиналом: пары фото на десктопе, свайп на мобиле)
  function initSliders() {
    document.querySelectorAll("[data-slider]").forEach(function (slider) {
      var track = slider.querySelector(".house-slider__track");
      var slides = slider.querySelectorAll(".house-slider__slide");
      var imgs = slider.querySelectorAll(".house-slider__slide img");
      var prevBtn = slider.querySelector(".house-slider__nav--prev");
      var nextBtn = slider.querySelector(".house-slider__nav--next");
      var dotsWrap = slider.querySelector(".house-slider__dots");
      var counter = slider.querySelector("[data-slider-counter]");
      if (!track || !slides.length) return;

      var index = 0;

      if (dotsWrap) {
        dotsWrap.innerHTML = "";
        slides.forEach(function (_, i) {
          var dot = document.createElement("button");
          dot.type = "button";
          dot.className = "house-slider__dot" + (i === 0 ? " is-active" : "");
          dot.setAttribute("aria-label", "Слайд " + (i + 1));
          dot.addEventListener("click", function () { index = i; update(); });
          dotsWrap.appendChild(dot);
        });
      }

      function update() {
        if (window.innerWidth >= 768) {
          track.style.transform = "translateX(-" + (index * 100) + "%)";
          if (counter) counter.textContent = (index * 2 + 1) + "\u00A0/\u00A0" + imgs.length;
        } else {
          track.style.transform = "";
        }
        if (dotsWrap) {
          dotsWrap.querySelectorAll(".house-slider__dot").forEach(function (d, i) {
            d.classList.toggle("is-active", i === index);
          });
        }
      }

      if (prevBtn) prevBtn.addEventListener("click", function () { index = (index - 1 + slides.length) % slides.length; update(); });
      if (nextBtn) nextBtn.addEventListener("click", function () { index = (index + 1) % slides.length; update(); });
      window.addEventListener("resize", update, { passive: true });
      update();
    });
  }

  // Интерактивная карта территории 1-9
  function initTerritoryMap() {
    var pins = document.querySelectorAll(".map-pin");
    var legendBtns = document.querySelectorAll("#territoryLegend button[data-pin]");
    var badgeEl = document.getElementById("territoryDetailBadge");
    var titleEl = document.getElementById("territoryDetailTitle");
    var descEl = document.getElementById("territoryDetailDesc");
    var btnEl = document.getElementById("territoryDetailBtn");
    var toggleBtn = document.getElementById("territoryToggleBtn");
    var panel = document.getElementById("territoryPanel");
    if (!pins.length) return;

    function selectPin(id, fromMapPin) {
      var data = TERRITORY_OBJECTS[id];
      if (!data) return;
      pins.forEach(function (p) { p.classList.toggle("is-active", p.getAttribute("data-pin") === id); });
      legendBtns.forEach(function (b) {
        var active = b.getAttribute("data-pin") === id;
        b.classList.toggle("is-active", active);
        if (active && fromMapPin && typeof b.scrollIntoView === "function") {
          try { b.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" }); } catch (e) {}
        }
      });
      if (badgeEl) badgeEl.textContent = data.badge;
      if (titleEl) titleEl.textContent = data.title;
      if (descEl) descEl.textContent = data.desc;
      if (btnEl) {
        btnEl.textContent = data.ctaText;
        btnEl.setAttribute("href", data.ctaHref);
      }
    }

    pins.forEach(function (p) {
      p.addEventListener("click", function () { selectPin(p.getAttribute("data-pin"), true); });
    });
    legendBtns.forEach(function (b) {
      b.addEventListener("click", function () { selectPin(b.getAttribute("data-pin"), false); });
    });

    if (toggleBtn && panel) {
      toggleBtn.addEventListener("click", function () {
        var collapsed = panel.classList.toggle("is-legend-collapsed");
        toggleBtn.textContent = collapsed ? "Развернуть список" : "Свернуть список";
      });
    }
  }

  // Шоппинг-теги в Bento-галерее
  function initShopTags() {
    document.querySelectorAll(".shop-tag").forEach(function (tag) {
      var dot = tag.querySelector(".shop-tag__dot");
      if (!dot) return;
      dot.addEventListener("click", function (e) {
        e.stopPropagation();
        var isOpen = tag.classList.contains("is-open");
        document.querySelectorAll(".shop-tag.is-open").forEach(function (t) { t.classList.remove("is-open"); });
        if (!isOpen) tag.classList.add("is-open");
      });
    });
    document.addEventListener("click", function () {
      document.querySelectorAll(".shop-tag.is-open").forEach(function (t) { t.classList.remove("is-open"); });
    });
  }

  function initFilters() {
    document.querySelectorAll("[data-filter-group]").forEach(function (group) {
      var targetSel = group.getAttribute("data-filter-group");
      var items = document.querySelectorAll(targetSel);
      var buttons = group.querySelectorAll("[data-filter]");
      buttons.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var val = btn.getAttribute("data-filter");
          buttons.forEach(function (b) { b.classList.toggle("is-active", b === btn); });
          items.forEach(function (item) {
            var cat = item.getAttribute("data-category") || "all";
            item.style.display = (val === "all" || cat === val) ? "" : "none";
          });
        });
      });
    });
  }

  function initLightbox() {
    var modal = document.getElementById("lightboxModal");
    var stage = document.getElementById("lightboxStage");
    var imgEl = document.getElementById("lightboxImg");
    var capEl = document.getElementById("lightboxCaption");
    var counterEl = document.getElementById("lightboxCounter");
    var thumbsEl = document.getElementById("lightboxThumbs");
    var closeBtn = document.getElementById("lightboxClose");
    var prevBtn = document.getElementById("lightboxPrev");
    var nextBtn = document.getElementById("lightboxNext");
    if (!modal || !imgEl) return;

    var currentItems = [];
    var currentIndex = 0;

    function isElementVisible(el) {
      if (!el) return false;
      var style = window.getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden";
    }

    function collectGroup(triggerEl) {
      var groupRoot =
        triggerEl.closest(".photo-grid-3, .bento-gallery, .house-slider, .service-row") ||
        document;
      var nodes = Array.prototype.slice.call(groupRoot.querySelectorAll("[data-lightbox-src]"));
      var items = [];
      var seen = {};
      var startIdx = 0;
      var targetSrc = triggerEl.getAttribute("data-lightbox-src") || "";

      nodes.forEach(function (node) {
        if (!isElementVisible(node)) return;
        var src = node.getAttribute("data-lightbox-src") || "";
        if (!src || seen[src]) return;
        seen[src] = true;
        if (src === targetSrc) startIdx = items.length;
        items.push({
          src: src,
          caption: node.getAttribute("data-lightbox-caption") || ""
        });
      });

      if (!items.length && targetSrc) {
        items.push({
          src: targetSrc,
          caption: triggerEl.getAttribute("data-lightbox-caption") || ""
        });
      }
      return { items: items, index: startIdx };
    }

    function renderThumbs() {
      if (!thumbsEl) return;
      thumbsEl.innerHTML = "";
      if (currentItems.length <= 1) {
        thumbsEl.classList.add("is-hidden");
        return;
      }
      thumbsEl.classList.remove("is-hidden");
      currentItems.forEach(function (item, idx) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lightbox__thumb" + (idx === currentIndex ? " is-active" : "");
        btn.setAttribute("aria-label", "Фото " + (idx + 1));
        var tImg = document.createElement("img");
        tImg.src = item.src;
        tImg.alt = item.caption || "";
        tImg.loading = "lazy";
        btn.appendChild(tImg);
        btn.addEventListener("click", function (e) {
          e.stopPropagation();
          showIndex(idx);
        });
        thumbsEl.appendChild(btn);
      });
    }

    function showIndex(idx) {
      if (!currentItems.length) return;
      currentIndex = (idx + currentItems.length) % currentItems.length;
      var item = currentItems[currentIndex];
      imgEl.src = item.src;
      imgEl.alt = item.caption || "";
      if (capEl) capEl.textContent = item.caption || "";
      if (counterEl) {
        counterEl.textContent = currentItems.length > 1
          ? (currentIndex + 1) + "\u00A0/\u00A0" + currentItems.length
          : "";
      }

      var hasNav = currentItems.length > 1;
      if (prevBtn) prevBtn.classList.toggle("is-hidden", !hasNav);
      if (nextBtn) nextBtn.classList.toggle("is-hidden", !hasNav);

      if (thumbsEl && hasNav) {
        var thumbBtns = thumbsEl.querySelectorAll(".lightbox__thumb");
        thumbBtns.forEach(function (b, i) {
          var active = i === currentIndex;
          b.classList.toggle("is-active", active);
          if (active && typeof b.scrollIntoView === "function") {
            try { b.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }); } catch (e) {}
          }
        });
      }
    }

    function openGroup(triggerEl) {
      var group = collectGroup(triggerEl);
      currentItems = group.items;
      currentIndex = group.index;
      renderThumbs();
      showIndex(currentIndex);
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function close() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    document.querySelectorAll("[data-lightbox-src]").forEach(function (el) {
      el.addEventListener("click", function (e) {
        if (e.target && e.target.closest && e.target.closest(".shop-tag")) return;
        openGroup(el);
      });
    });

    if (prevBtn) prevBtn.addEventListener("click", function (e) { e.stopPropagation(); showIndex(currentIndex - 1); });
    if (nextBtn) nextBtn.addEventListener("click", function (e) { e.stopPropagation(); showIndex(currentIndex + 1); });
    if (closeBtn) closeBtn.addEventListener("click", close);

    modal.addEventListener("click", function (e) {
      if (e.target === modal || e.target === stage) close();
    });

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") showIndex(currentIndex - 1);
      else if (e.key === "ArrowRight") showIndex(currentIndex + 1);
    });

    // Свайп влево/вправо на мобильных
    var touchStartX = 0;
    var touchStartY = 0;
    if (stage) {
      stage.addEventListener("touchstart", function (e) {
        if (!e.touches || !e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });
      stage.addEventListener("touchend", function (e) {
        if (!e.changedTouches || !e.changedTouches.length || currentItems.length <= 1) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) {
          showIndex(dx < 0 ? currentIndex + 1 : currentIndex - 1);
        }
      }, { passive: true });
    }
  }

  function initGoalsAndHelpers() {
    document.querySelectorAll('a[href^="tel:"]').forEach(function (a) {
      a.addEventListener("click", function () { reachGoal("phone_click"); });
    });
    document.querySelectorAll('a[href*="t.me/"]').forEach(function (a) {
      a.addEventListener("click", function () { reachGoal("tg_click"); });
    });
    document.querySelectorAll('a[href*="vk.com/"]').forEach(function (a) {
      a.addEventListener("click", function () { reachGoal("vk_click"); });
    });
    document.querySelectorAll('a[href^="/booking"]').forEach(function (a) {
      a.addEventListener("click", function () { reachGoal("booking_open"); });
    });

    var copyBtn = document.getElementById("copyCoordsBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", function () {
        var coords = copyBtn.getAttribute("data-coords") || "53.4718, 50.0384";
        if (navigator.clipboard) navigator.clipboard.writeText(coords).catch(function () {});
        var old = copyBtn.textContent;
        copyBtn.textContent = "Координаты скопированы ✓";
        reachGoal("coords_copy");
        setTimeout(function () { copyBtn.textContent = old; }, 2200);
      });
    }

    if (window.location.hash === "#popupzero-70") {
      var el70 = document.getElementById("barn-70");
      if (el70) el70.scrollIntoView({ behavior: "smooth" });
    } else if (window.location.hash === "#popupzero-130") {
      var el130 = document.getElementById("barn-130");
      if (el130) el130.scrollIntoView({ behavior: "smooth" });
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    initBookingForms();
    initHeroVideo();
    initYandexReviews();
    initHeaderAndScroll();
    initSliders();
    initTerritoryMap();
    initShopTags();
    initFilters();
    initLightbox();
    initGoalsAndHelpers();
  });
})();
