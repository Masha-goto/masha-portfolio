jQuery(function ($) {
  const breakpoint = 768; // SPとPCの境界幅

  // 🟩 ドロワーメニュー開閉
  $("#js-button-drawer").on("click", function () {
    $(this).toggleClass("is-checked");
    $("#js-drawer").slideToggle(200);
    $("body").toggleClass("is-fixed");
  });

  // 🟦 リサイズ時の状態リセット
  $(window).on("resize", function () {
    const windowWidth = $(window).width();

    if (windowWidth > breakpoint) {
      // 💻 PC幅になったとき：常にドロワーを表示状態に戻す
      $("#js-drawer").show();
      $("#js-button-drawer").removeClass("is-checked");
      $("body").removeClass("is-fixed");
    } else {
      // 📱 SP幅のとき：初期状態は閉じる
      if (!$("#js-button-drawer").hasClass("is-checked")) {
        $("#js-drawer").hide();
      }
    }
  }).trigger("resize"); // ← ページ読み込み時にも一度実行
});


jQuery(function ($) {
  $("a[href^='#']").on("click", function (e) {
    e.preventDefault();

    const speed = 400;
    const id = $(this).attr("href");
    const target = id === "#" || id === "" ? $("html") : $(id);

    if (!target.length) return;

    // --- ブレークポイントによってヘッダー高さを分ける ---
    let headerHeight = 0;

    if (window.matchMedia("(max-width: 768px)").matches) {
      // SP（fixedヘッダーなので高さ分ずらす）
      // headerHeight = $(".header").outerHeight() || 0;
      headerHeight = 88;
    } else {
      // PC（ヘッダーは左カラムに固定なのでズレ不要）
      headerHeight = 0;
    }

    // --- スクロール位置を計算 ---
    let position = target.offset().top - headerHeight;
    if (position < 0) position = 0;

    // --- Safari対策：確実にスクロール ---
    $("html")
      .add("body")
      .stop()
      .animate({ scrollTop: position }, speed, "swing");

    // --- SPメニューを閉じる処理 ---
    if (window.innerWidth <= 768) {
      $("#js-drawer").fadeOut(200);
      $("#js-button-drawer").removeClass("is-checked");
      $("body").removeClass("is-fixed"); // スクロール固定解除
    }
  });
});
