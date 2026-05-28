$(function () {
  //메뉴
  $("nav>ul>li").on("mouseover focusin", function () {
    $(".sub, .bg").stop().slideDown();
  });
  $("nav>ul>li").on("mouseout focusout", function () {
    $(".sub, .bg").stop().slideUp();
  });

  //좌우 슬라이드
  setInterval(function () {
    $(".slide ul").animate({ left: "-100%" }, 500, function () {
      $(".slide ul li:first").appendTo(".slide ul");
      $(".slide ul").css("left", "0");
    });
  }, 3000);

  //팝업
  $(".popup01").click(function () {
    $(".modal_popup").show();
  });
  $(".close").click(function () {
    $(".modal_popup").hide();
  });
});
