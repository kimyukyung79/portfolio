// ==============================
// YK Portfolio main.js (FINAL)
// ==============================

$(function () {

  // ------------------------------------------------------------
  // ✅ (1) 섹션 이동 + 탭 전환 (About / Coding / Design / Contact)
  // ------------------------------------------------------------
  const $scrollBtns = $('[data-animation-scroll="true"]');

  $scrollBtns.on('click', function () {
    const target = $(this).data('target');
    if (!target) return;

    // ✅ Coding / Design 탭 자동 전환
    if (target === "#design") {
      $(".de .design-page").show();
      $(".co .coding-page").hide();
      $(".de .page-img").addClass("on");
      $(".co .page-img").removeClass("on");
    } else if (target === "#coding") {
      $(".de .design-page").hide();
      $(".co .coding-page").show();
      $(".co .page-img").addClass("on");
      $(".de .page-img").removeClass("on");
    }

    // ✅ 스크롤 이동
    const $targetEl = $(target);
    if ($targetEl.length) {
      const top = $targetEl.offset().top;
      $("html, body").animate({ scrollTop: top }, 700);
    }

    // ✅ 기존에 animationMove 함수가 있으면 유지
    if (typeof animationMove === "function") {
      animationMove(target);
    }
  });


  // ------------------------------------------------------------
  // ✅ (2) AOS
  // ------------------------------------------------------------
  AOS.init({
    duration: 3000,
    delay: 500
  });


  // ------------------------------------------------------------
  // ✅ (3) 코딩 모달 프레임(배경) 반응형
  // ------------------------------------------------------------
  function changeBackgroundByWidth() {
    // ✅ 코딩 모달만 타겟
    const bgImg = document.querySelector(".coding-modal .background-img img");
    if (!bgImg) return;

    const width = window.innerWidth;

    if (width <= 910) {
      bgImg.src = "images/background4.png";
    } else {
      bgImg.src = "images/background2.png";
    }
  }

  changeBackgroundByWidth();


  // ------------------------------------------------------------
  // ✅ (4) go-top
  // ------------------------------------------------------------
  $(window).on("scroll", function () {
    if ($(window).scrollTop() >= 750) $(".go-top").fadeIn();
    else $(".go-top").fadeOut();
  });

  $(".go-top").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, 700);
  });


  // ------------------------------------------------------------
  // ✅ (5) 탭 전환 (Coding / Design 큰 제목 클릭)
  // ------------------------------------------------------------
  $(".tabtitle h3").on("click", function () {
    const idx = $(this).index();

    $(".tabmenu > *").find(".page-img").removeClass("on");
    $(".tabmenu > *").eq(idx).find(".page-img").addClass("on");

    $(".tabmenu > *").find(".projectfile").hide();
    $(".tabmenu > *").eq(idx).find(".projectfile").show();
  });


  // ------------------------------------------------------------
  // ✅ (6) 코딩 모달 열기 (한 번만!)
  // ------------------------------------------------------------
  $(".coding-item").on("click", function () {

    const img = $(this).data("img");
    const title = $(this).data("title");
    const desc = $(this).data("desc");
    const tools = $(this).data("tools");
    const role = $(this).data("role");

    const original = $(this).data("original");
    const redesign = $(this).data("redesign");
    const clonecoding = $(this).data("clonecoding");
    const process = $(this).data("process");

    // ✅ 프레임 반응형 적용
    changeBackgroundByWidth();

    // ✅ 카드 콘텐츠 세팅
    $("#modalImg").attr("src", img);
    $("#modalTitle").text(title);
    $("#modalDesc").text(desc);
    $("#modalTools").text(tools);
    $("#modalRole").html(role);

    // ✅ 버튼 세팅
    if (original) {
      $("#modalOriginal")
        .attr("href", original)
        .attr("target", "_blank")
        .attr("rel", "noopener noreferrer")
        .show();
    } else {
      $("#modalOriginal").hide();
    }

    // 2번째 버튼: Redesign or Clone
    if (redesign) {
      $("#modalRedesign")
        .attr("href", redesign)
        .attr("target", "_blank")
        .attr("rel", "noopener noreferrer")
        .text("Redesign")
        .show();
    } else if (clonecoding) {
      $("#modalRedesign")
        .attr("href", clonecoding)
        .attr("target", "_blank")
        .attr("rel", "noopener noreferrer")
        .text("Clone")
        .show();
    } else {
      $("#modalRedesign").hide();
    }

    // Process 버튼
    if (process) {
      $("#modalProcess")
        .attr("href", process)
        .attr("target", "_blank")
        .attr("rel", "noopener noreferrer")
        .show();
    } else {
      $("#modalProcess").hide();
    }

    // ✅ 프로젝트별 배경 프레임(원하면 유지)
    const codingFrames = [
      "images/background2.png",
      "images/background1-2.png",
      "images/background1-3.png",
      "images/background1-4.png"
    ];
    const idx = $(".coding-item").index(this);
    if (codingFrames[idx]) {
      $(".coding-modal .background-img > img").attr("src", codingFrames[idx]);
    }

    $(".coding-modal .background-wrap").fadeIn();
  });

  // ✅ 코딩 모달 닫기 (코딩 모달 안의 close만)
  $(".coding-modal .close-btn").on("click", function () {
    $(".coding-modal .background-wrap").fadeOut();
  });


  // ------------------------------------------------------------
  // ✅ (7) 디자인 모달 (Swiper + 반응형 프레임)
  // ------------------------------------------------------------
  let designSwiper = null;

  // ✅ 현재 열린 디자인 프레임 저장
  let currentDesignBgPc = "";
  let currentDesignBgMobile = "";

  function changeDesignBackgroundByWidth() {
    if (!$(".design-bg-wrap").is(":visible")) return;
    if (!currentDesignBgPc) return;

    const width = window.innerWidth;
    const src = (width <= 910 && currentDesignBgMobile)
      ? currentDesignBgMobile
      : currentDesignBgPc;

    $(".design-bg-wrap .background-img > img").attr("src", src);
  }

  // ✅ 스크롤 고정용
  let scrollY = 0;

  $(".design-item").on("click", function () {
    const title = $(this).attr("data-title") || "";
    const imagesStr = $(this).attr("data-images") || "[]";
    const type = $(this).attr("data-type") || "";

    // ✅ PC/모바일 프레임 저장
    currentDesignBgPc = $(this).attr("data-bg") || "";
    currentDesignBgMobile = $(this).attr("data-bg-m") || "";

    // 이미지 배열 파싱
    let images = [];
    try {
      images = JSON.parse(imagesStr);
    } catch (e) {
      console.error("data-images JSON 파싱 실패:", imagesStr);
      images = [];
    }

    // 슬라이드 비우기
    const $wrapper = $("#designSwiperWrapper");
    $wrapper.empty();

    // 슬라이드 생성
    images.forEach((src) => {
      $wrapper.append(`
        <div class="swiper-slide">
          <div class="design-slide-scroll">
            <img src="${src}" alt="${title}">
          </div>
        </div>
      `);
    });

    // 카드뉴스/스크롤탑 타입 처리
    $(".design-bg-wrap").toggleClass(
      "is-scrolltop",
      type === "cardnews" || type === "scrolltop"
    );

    // ✅ 모달 열기(스크롤 고정)
    scrollY = window.scrollY;
    $("body").addClass("modal-open").css("top", `-${scrollY}px`);
    $(".design-modal").addClass("on");

    // ✅ 모달 표시 후 프레임 적용 + swiper 세팅
    $(".design-bg-wrap").fadeIn(0, function () {

      // ✅ 프레임 반응형 적용 (열린 다음에 한 번 더)
      changeDesignBackgroundByWidth();

      // 기존 swiper 제거
      if (designSwiper) {
        designSwiper.destroy(true, true);
        designSwiper = null;
      }

      // Swiper 초기화
      designSwiper = new Swiper(".design-swiper", {
        loop: images.length > 1,
        initialSlide: 0,
        observer: true,
        observeParents: true,
        navigation: {
          nextEl: ".design-next",
          prevEl: ".design-prev",
        },
      });

      // 카드뉴스/스크롤탑이면 스크롤 맨 위로
      if (type === "cardnews" || type === "scrolltop") {
        designSwiper.slideToLoop(0, 0);

        requestAnimationFrame(() => {
          $(".design-card").scrollTop(0);
          $("#designSwiperWrapper .design-slide-scroll").scrollTop(0);
          $(".design-swiper .swiper-slide-active .design-slide-scroll").scrollTop(0);
        });
      }
    });
  });

  // ✅ 디자인 모달 닫기
  $(".design-close-btn").on("click", function () {

    $(".design-bg-wrap").fadeOut();

    if (designSwiper) {
      designSwiper.destroy(true, true);
      designSwiper = null;
    }

    // 값 초기화
    currentDesignBgPc = "";
    currentDesignBgMobile = "";

    // 스크롤 복귀
    $(".design-modal").removeClass("on");
    $("body").removeClass("modal-open").css("top", "");
    window.scrollTo(0, scrollY);
  });


  // ------------------------------------------------------------
  // ✅ (8) resize 시 코딩/디자인 프레임 둘 다 반응형 갱신
  // ------------------------------------------------------------
  window.addEventListener("resize", function () {
    changeBackgroundByWidth();       // 코딩 모달
    changeDesignBackgroundByWidth(); // 디자인 모달
  });

});
