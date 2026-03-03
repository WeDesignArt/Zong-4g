if (window.location.host === "localhost") {
  var base_url = window.location.origin + "/zongweb/";
  var upload_url = window.location.origin + "/zongweb/assets/images/popup/";
} else {
  var base_url = window.location.origin + "/";
  var upload_url = window.location.origin + "/assets/images/popup/";
}


$(document).ready(function () {
  Array.prototype.forEach.call(document.getElementsByClassName("js-choice"), function (el) {
    new Choices(el, {
      searchEnabled: false,
      removeItemButton: true,
      itemSelectText: "",
    });
  });
});



// Array.prototype.forEach.call(
//   document.getElementsByClassName("js-choice"),
//   function (el) {
//     new Choices(el, {
//       searchEnabled: false,
//       removeItemButton: true,
//       itemSelectText: "",
//     });
//   }
// );

document.addEventListener("DOMContentLoaded", function () {
  yall({
    events: {
      // The object key is sent as the first argument to `addEventListener`,
      // which is the event. The corresponding value can be the callback if you
      // don't want to send any options to `addEventListener`.
      load: function (event) {
        if (
          !event.target.classList.contains("lazy") &&
          event.target.nodeName == "IMG"
        ) {
          event.target.classList.add("yall-loaded");
        }
      },
      // If we want to pass options to the third argument in `addEventListener`,
      // we can use a nested object syntax like so:
      error: {
        // Here, the `listener` member is the callback.
        listener: function (event) {
          if (
            !event.target.classList.contains("lazy") &&
            event.target.nodeName == "IMG"
          ) {
            event.target.classList.add("yall-error");
          }
        },
        // The option below is sent as the third argument to `addEventListener`,
        // offering more control over how events are bound. If you want to
        // specify `useCapture` in lieu of options pass a boolean here instead.
        options: {
          once: true,
        },
      },
    },
  });
});
// if ($(".chosen-select").length > 0) {
//   $(".chosen-select").data("placeholder", "Select Country").chosen({
//     width: "100%",
//   });
// }

if ($("#main_slider").length > 0) {
  $("#main_slider").owlCarousel({
    animateOut: "fadeOut",
    autoplay: true,
    lazyLoad: true,
    autoplayTimeout: 8000,
    autoplayHoverPause: true,
    dots: true,
    items: 1,
    mouseDrag: true,
    touchDrag: true,
    loop: true,
    nav: false,
    navText: [
      '<span class="icon-arrow-left"></span>',
      '<span class="icon-arrow-right"></span>',
    ],
    responsive: {
      0: {
        nav: false,
        dots: false,  // Hide dots in mobile view (0 to 1199 pixels wide)

      },
      1200: {
        nav: false,
      },
    },
  });
}
if ($("#offer_slider").length > 0) {
  $("#offer_slider").owlCarousel({
    animateOut: "fadeOut",
    autoplay: true,
    autoplayTimeout: 5000,
    dots: false,
    items: 1,
    lazyLoad: true,

    mouseDrag: true,
    touchDrag: true,
    loop: true,
    nav: true,
    navText: [
      '<span class="icon-arrow-left"></span>',
      '<span class="icon-arrow-right"></span>',
    ],
    responsive: {
      0: {
        nav: true,
      },
      1200: {
        nav: true,
      },
    },
  });
}

jQuery("#myModal").on("hidden.bs.modal", function (e) {
  // do something...
  jQuery("#myModal iframe").attr("src", jQuery("#myModal  iframe").attr("src"));
});

$(".close_chat").click(function () {
  $(".live_chat").fadeOut(500);
});

function bundle_accordion() {
  var icons_acc = {
    header: "far fa-plus-square",
    activeHeader: "far fa-minus-square",
  };

  $(".bundle_accordion").accordion({
    heightStyle: "content",
    icons: icons_acc,
    collapsible: true,
    beforeActivate: function (event, ui) {
      // The accordion believes a panel is being opened
      if (ui.newHeader[0]) {
        var currHeader = ui.newHeader;
        var currContent = currHeader.next(".ui-accordion-content");
        // The accordion believes a panel is being closed
      } else {
        var currHeader = ui.oldHeader;
        var currContent = currHeader.next(".ui-accordion-content");
      }
      // Since we've changed the default behavior, this detects the actual status
      var isPanelSelected = currHeader.attr("aria-selected") == "true";

      // Toggle the panel's header
      currHeader
        .toggleClass("ui-corner-all", isPanelSelected)
        .toggleClass(
          "accordion-header-active ui-state-active ui-corner-top",
          !isPanelSelected
        )
        .attr("aria-selected", (!isPanelSelected).toString());

      // Toggle the panel's icon
      currHeader
        .children(".ui-icon")
        .toggleClass("far fa-plus-square", isPanelSelected)
        .toggleClass("far fa-minus-square", !isPanelSelected);

      // Toggle the panel's content
      currContent.toggleClass("accordion-content-active", !isPanelSelected);
      if (isPanelSelected) {
        currContent.slideUp();
      } else {
        currContent.slideDown();
      }

      return false; // Cancel the default action
    },
    // active: false
  });
}

jQuery(document).ready(function ($) {
  if ($(".custom_bundle_wrapper").length > 0) {
    $(".custom_bundle_wrapper").removeClass("op_5");
    $(".mera_bundle_loader").removeClass("d-block");
  }
  if ($("select.form-control").length > 0) {
    $("select.form-control").addClass("form-select");
    // $(".mera_bundle_loader").removeClass("d-block");
  }

  if (location.search.split("noframe=")[1]) {
    var myParam = location.search.split("noframe=")[1];
    // alert(myParam);
    if (myParam === "yes") {
      $(".divframe").hide();
      $("#news_scroller").hide();
    }
  }

  if ($(".zong_code").length > 0) {
    $(".zong_code option").remove();
    $(".zong_code").append(
      '<option value="0310">0310</option> <option value="0311">0311</option> <option value="0312">0312</option> <option value="0313">0313</option> <option value="0314">0314</option> <option value="0315">0315</option> <option value="0316">0316</option> <option value="0317">0317</option><option value="0318">0318</option><option value="0319">0319</option>'
    );
  }

  if ($(".number_code").length > 0) {
    $(".number_code").append(
      '<option value="0310">0310</option> <option value="0311">0311</option> <option value="0312">0312</option> <option value="0313">0313</option> <option value="0314">0314</option> <option value="0315">0315</option> <option value="0316">0316</option> <option value="0317">0317</option> <option value="0318">0318</option> <option value="0319">0319</option> <option value="0300">0300</option> <option value="0301">0301</option> <option value="0302">0302</option> <option value="0303">0303</option> <option value="0304">0304</option> <option value="0305">0305</option> <option value="0306">0306</option> <option value="0307">0307</option> <option value="0308">0308</option> <option value="0309">0309</option><option value="0340">0340</option> <option value="0341">0341</option> <option value="0342">0342</option> <option value="0343">0343</option> <option value="0344">0344</option> <option value="0345">0345</option> <option value="0346">0346</option> <option value="0347">0347</option> <option value="0348">0348</option> <option value="0331">0331</option> <option value="0332">0332</option> <option value="0333">0333</option> <option value="0334">0334</option> <option value="0335">0335</option> <option value="0336">0336</option> <option value="0337">0337</option><option value="0330">0330</option> <option value="0320">0320</option> <option value="0321">0321</option> <option value="0322">0322</option> <option value="0323">0323</option> <option value="0324">0324</option> <option value="0325">0325</option> <option value="0364">0364</option><option value="0349 ">0349 </option>'
    );
    $(".chosen-select").trigger("chosen:updated");
  }

  $(".call_feedback").click(function () {
    $(".feedback_area").toggleClass("active");
    // $('body').toggleClass('height_flow');
  });

  $(".close_feedback").click(function () {
    $(".feedback_area").toggleClass("active");
    // $('body').toggleClass('height_flow');
  });
  $.ajax({
    url: "" + base_url + "Functions/getticker",
    type: "POST",
    dataType: "json",
    headers: {
      "X-Requested-With": "XMLHttpRequest",
    },
    success: function (data) {
      // console.log("data", data);
      if (data.status == 1) {
        getticker = data.getticker;
        size = getticker.length;
        if (size == 0) {
        } else {
          $.each(getticker, function (i) {
            $("#tickerlist").append(
              '<li><a href="' +
              getticker[i].ticker_link +
              '">' +
              getticker[i].ticker_title +
              "</a></li>"
            );
          });
          $("#news_scroller").marquee({
            delayBeforeStart: 0,
            duration: 16000,
            pauseOnHover: true,
          });
        }
      }
    },
  });

  // $("#news_scroller").marquee({
  //   delayBeforeStart: 0,
  //   duration: 36000,
  //   pauseOnHover: true,
  // });

  var btn = $(".back_top");
  $(".phonemask").mask("0000-0000000");
  $(".cnicNumber").mask("00000-0000000-0");

  $(window).scroll(function () {
    if ($(window).scrollTop() > 300) {
      btn.addClass("show");
    } else {
      btn.removeClass("show");
    }
  });

  btn.on("click", function (e) {
    e.preventDefault();
    $("html, body").animate(
      {
        scrollTop: 0,
      },
      "300"
    );
  });

  Modernizr.on("webp", function (result) {
    if (result) {
    } else {
      $(".webpimg_slider").remove();
      $(".webpimg").removeAttr("srcset");
    }
  });

  /////////////// CNIC //////////////
  $("#cnic").keydown(function (e) {
    var key = e.which || e.keyCode; // Compatible way to get the key code
  
    // Allow backspace, tab, escape, enter, and ctrl+A
    if (
      key === 8 || // Backspace
      key === 9 || // Tab
      key === 27 || // Escape
      key === 13 || // Enter
      (key === 65 && e.ctrlKey === true) || // Ctrl+A
      (key >= 35 && key <= 40) // Arrow keys
    ) {
      return; // let it happen, don't do anything
    }
  
    // Prevent default if not a number key or numpad number key
    if ((key < 48 || key > 57) && (key < 96 || key > 105)) {
      e.preventDefault();
    }
  
    // Get the current value length
    var length = $(this).val().length;
  
    // Add hyphen after 5th and 13th character
    if (length === 5 || length === 13) {
      $(this).val($(this).val() + "-");
    }
  });
  
  

  // insert class in body tag of page name
  var parts = window.location.pathname.split("/").pop();
  document.body.className = parts;
  // console.log(parts);

  // lg menu trigger
  $(".lg_menu_trigger").click(function () {
    $(this).toggleClass("rotate");
    $(".lg_menu").toggleClass("open");
  });

  // search trigger
  $(".search_trigger, .close_gbtn").click(function (e) {
    $(".search_holder").toggleClass("open");
    e.stopPropagation();
  });

  // hiding search
  /* $(document).click(function (e) {
    if (!$(e.target).is('.search_holder, .search_holder *')) {
      $('.search_holder').removeClass('open');
    }
  }); */

  // sm menu trigger
  $(document).on("click", ".sm_menu_trigger, .close_nav", function () {
    $(".sm_menu").toggleClass("open");
    $(this).removeClass("rotate");
  });

  /* 
  $('.sm_menu_trigger, .close_nav ').click (function(){
    //$(this).toggleClass('rotate');
  }); */

  /*$(window).resize(function(){
     if(viewport().width >= 768){
      $('.btn_group ul').css('display', 'block');
    } 
    if(viewport().width < 1199){
      $('header').find('.lg_menu').removeClass('lg_menu').addClass('menu_holder');
      $('.menu_btn_holder').find('.lg_menu_trigger').removeClass('lg_menu_trigger').addClass('sm_menu_trigger');
      console.log('Less than window');
    }
  });*/

  if ($(window).width() < 1199) {
    $("header").find(".lg_menu").removeClass("lg_menu").addClass("sm_menu");
    $(".menu_btn_holder")
      .find(".lg_menu_trigger")
      .removeClass("lg_menu_trigger")
      .addClass("sm_menu_trigger");

    $("header .nav_holder > .container")
      .removeClass("container")
      .addClass("container-fluid");

    $(".sm_menu ul > li:has(ul)").addClass("has-sub");

    $(".sm_menu ul > li > a").click(function () {
      var checkElement = $(this).next();

      $(".sm_menu li").removeClass("active");
      $(this).closest("li").addClass("active");

      if (checkElement.is("ul") && checkElement.is(":visible")) {
        $(this).closest("li").removeClass("active");
        checkElement.slideUp("normal");
      }

      if (checkElement.is("ul") && !checkElement.is(":visible")) {
        $(".sm_menu ul ul:visible").slideUp("normal");
        checkElement.slideDown("normal");
      }

      if (checkElement.is("ul")) {
        return false;
      } else {
        return true;
      }
    });
    // wraping table
    $(".mb_table").wrap('<div class="table-responsive"></div>');

    // add class for responsive table
    $(".inner_content").find(".plan_detail").addClass("table-responsive");
  }

  $(".lg_menu ul > li:has(ul)").addClass("has-sub");
  $(".lg_menu ul > li > a").hover(function () {
    $(".lg_menu ul > li").removeClass("active");
    $(this).closest("li").addClass("active");
  });
  /*
    $('.lg_menu ul > li > a').click(function () {
      var checkElement = $(this).next();
	
      $('.lg_menu li').removeClass('active');
      $(this).closest('li').addClass('active');
	
      if ((checkElement.is('ul')) && (checkElement.is(':visible'))) {
        $(this).closest('li').removeClass('active');
        checkElement.slideUp('normal');
      }
	
      if ((checkElement.is('ul')) && (!checkElement.is(':visible'))) {
        $('.lg_menu ul ul:visible').slideUp('normal');
        checkElement.slideDown('normal');
      }
	
      if (checkElement.is('ul')) {
        return false;
      } else {
        return true;
      }
    });
	
     $('.lg_menu ul > li a, .lg_menu ul > li ul li a').one("mouseleave", function () {
      setTimeout(function () {
        $('.lg_menu ul > li ul').slideUp(800);
        // alert("Hello");
      }, 2500);
    });
     */

  if ($(".accord_single").length > 0) {
    var icons = {
      header: "icon-arrow-down",
      activeHeader: "icon-arrow-up",
    };

    var $accordions = $(".accord_single")
      .accordion({
        heightStyle: "content",
        icons: icons,
        collapsible: true,
        active: false,
      })
      .on("click", function () {
        $accordions.not(this).accordion("option", "active", false);
      });
  }

  var icons = {
    header: "icon-arrow-down",
    activeHeader: "icon-arrow-up",
  };
  if ($("#content_accord").length > 0) {
    $("#content_accord").accordion({
      heightStyle: "content",
      icons: icons,
      collapsible: true,
      active: false,
    });
  }
  if ($(".content_accord_multi").length > 0) {
    $(".content_accord_multi").accordion({
      heightStyle: "content",
      icons: icons,
      collapsible: true,
      active: false,
    });
  }

  var sync1 = $("#sync1");
  var sync2 = $("#sync2");
  var slidesPerPage = 3; //globaly define number of elements per page
  var syncedSecondary = true;

  sync1
    .owlCarousel({
      autoplay: false,
      dots: false,
      loop: true,
      items: 1,
      nav: true,
      responsiveRefreshRate: 200,
      slideSpeed: 2000,
      navText: [
        '<svg width="100%" height="100%" viewBox="0 0 11 20"><path style="fill:none;stroke-width: 1px;stroke: #000;" d="M9.554,1.001l-8.607,8.607l8.607,8.606"/></svg>',
        '<svg width="100%" height="100%" viewBox="0 0 11 20" version="1.1"><path style="fill:none;stroke-width: 1px;stroke: #000;" d="M1.054,18.214l8.606,-8.606l-8.606,-8.607"/></svg>',
      ],
    })
    .on("changed.owl.carousel", syncPosition);

  sync2
    .on("initialized.owl.carousel", function () {
      sync2.find(".owl-item").eq(0).addClass("current");
    })
    .owlCarousel({
      items: slidesPerPage,
      dots: false,
      margin: 5,
      nav: false,
      smartSpeed: 200,
      slideSpeed: 500,
      slideBy: slidesPerPage, //alternatively you can slide by 1, this way the active slide will stick to the first item in the second carousel
      responsiveRefreshRate: 100,
    })
    .on("changed.owl.carousel", syncPosition2);

  function syncPosition(el) {
    //if you set loop to false, you have to restore this next line
    // var current = el.item.index;

    //if you disable loop you have to comment this block
    var count = el.item.count - 1;
    var current = Math.round(el.item.index - el.item.count / 2 - 0.5);

    if (current < 0) {
      current = count;
    }

    if (current > count) {
      current = 0;
    }

    //end block

    sync2
      .find(".owl-item")
      .removeClass("current")
      .eq(current)
      .addClass("current");
    var onscreen = sync2.find(".owl-item.active").length - 1;
    var start = sync2.find(".owl-item.active").first().index();
    var end = sync2.find(".owl-item.active").last().index();

    if (current > end) {
      sync2.data("owl.carousel").to(current, 100, true);
    }
    if (current < start) {
      sync2.data("owl.carousel").to(current - onscreen, 100, true);
    }
  }

  function syncPosition2(el) {
    if (syncedSecondary) {
      var number = el.item.index;
      sync1.data("owl.carousel").to(number, 100, true);
    }
  }

  sync2.on("click", ".owl-item", function (e) {
    e.preventDefault();
    var number = $(this).index();
    sync1.data("owl.carousel").to(number, 300, true);
  });

  // Instantiate EasyZoom plugin

  if ($(".easyzoom").length > 0) {
    var $easyzoom = $(".easyzoom").easyZoom();
  }

  if ($(".hot_carousel").length > 0) {
    $(".hot_carousel").owlCarousel({
      autoplay: true,
      autoplayHoverPause: true,
      autoplayTimeout: 8000,
      lazyLoad: true,
      dots: false,
      loop: true,
      nav: true,
      navText: [
        '<span class="icon-arrow-left"></span>',
        '<span class="icon-arrow-right"></span>',
      ],
      // animateOut: 'fadeOut',
      // mouseDrag: false,
      // touchDrag: false,
      responsive: {
        0: {
          items: 1,
          stagePadding: 20,
          nav: false,
          margin: 10,
          // nav: false,
        },
        768: {
          items: 2,
          stagePadding: 10,
          margin: 15,
          // nav: false,
        },
        1200: {
          items: 3,
          stagePadding: 10,
          margin: 15,
          // nav: false,
        },
      },
    });
  }

  $('[data-toggle="tooltip"]').tooltip();

  $("#voucherclick").click(function () {
    $.ajax({
      url: "" + base_url + "Functions/getvoucher_redeem",
      type: "POST",
      dataType: "json",
      headers: {
        "X-Requested-With": "XMLHttpRequest",
      },
      success: function (data) {
        if (data.status == 1) {
          $(".show_code_voucher").html(data.code);
          $("#copyToClipboardval").val(data.code);
        } else {
          $("#copyToClipboardval").val("no Code");
          $(".show_code_voucher").html("No Code");
        }
        // $(".show_code_voucher").show();
        $("#voucherclick").toggle();
        // $(".show_code_voucher").toggle();
        // $(".show_code_voucher").css({"display:", "inline-block"});
        $(".show_code_voucher").css({ display: "inline-block" });

        var $temp = $("<input>");
        $("body").append($temp);
        $temp.val($(".show_code_voucher").text()).select();
        document.execCommand("copy");
        $temp.remove();
      },
    });
  });
  $("#copycode").click(function () {
    var $temp = $("<input>");
    $("body").append($temp);
    $temp.val($(this).text()).select();
    document.execCommand("copy");
    $temp.remove();
  });

  // bootstrap 5 classes start
  if ($(".float-left").length > 0) {
    let classCount = $(".float-left").length;
    // console.log(
    //   '"float-left" has been found ' +
    //   classCount +
    //   ' times please replace it with "float-start" '
    // );

    $(".float-left").each(function () {
      $(this).removeClass("float-left");
      $(this).addClass("float-start");
    });
  }

  if ($(".float-right").length > 0) {
    let classCount = $(".float-right").length;
    console.log(
      '"float-right" has been found ' +
      classCount +
      ' times please replace it with "float-end" '
    );
    $(".float-right").each(function () {
      $(this).removeClass("float-right");
      $(this).addClass("float-end");
    });
  }

  if ($(".no-gutters").length > 0) {
    let classCount = $(".no-gutters").length;
    // console.log(
    //   '"no-gutters" has been found ' +
    //   classCount +
    //   ' times please replace it with "g-0" '
    // );
    $(".no-gutters").each(function () {
      $(this).removeClass("no-gutters");
      $(this).addClass("g-0");
    });
  }

  if ($(".form-row").length > 0) {
    let classCount = $(".form-row").length;
    // console.log(
    //   '"form-row" has been found ' +
    //   classCount +
    //   ' times please replace it with "row" '
    // );
    $(".form-row").each(function () {
      $(this).removeClass("form-row");
      $(this).addClass("row oldClass");
    });
  }

  if ($(".form-group").length > 0) {
    let classCount = $(".form-group").length;
    // console.log(
    //   '"form-group" has been found ' +
    //   classCount +
    //   ' times please replace it with "mb-3" for space between form fields '
    // );
  }
  // bootstrap 5 classes end

  // IDD Mera Apna Bundle Start
  $(".simtype").change(function () {
    $(".mins").removeAttr("checked");
    $(".valid_select").removeAttr("checked");
    $(".subscribe_btn_row").addClass("disable_row");

    $(".user_tel").val("");
    $(".bundle_amount").empty();
    $(".bundle_amount").html("00");

    if (this.value == "") {
    } else {
      $(this)
        .parents(".custom_bundle_wrapper")
        .find(".custom_bundle_row")
        .slice(2)
        .addClass("disable_row");
      $(".destination_row").removeClass("disable_row");
      $(".destination").empty();
      datas = ajaxbundle("simtype");
      response = datas.responseJSON;
      $.each(response.getiddbundle, function (i) {
        destination = response.getiddbundle[i].destination;
        breakout = response.getiddbundle[i].breakout;
        dest_breakout = destination + " (" + breakout + ")";
        $(".destination").append(
          "<option value=''>Select Destination</option>"
        );
        $(".destination").append(
          '<option value="' +
          response.getiddbundle[i].destination +
          '">' +
          dest_breakout +
          "</option>"
        );
      });
    }
  });

  $(".destination").change(function () {
    $(".mins").removeAttr("checked");
    $(".valid_select").removeAttr("checked");
    $(".user_tel").val("");
    $(".user_tel_row").addClass("disable_row");
    $(".bundle_amount").empty();
    $(".bundle_amount").html("00");
    $(".subscribe_btn_row").addClass("disable_row");

    if (this.value == "") {
      // $(this).parents('.custom_bundle_wrapper .custom_bundle_row:not(:first-child)').addClass('disable_row');
      $(this)
        .parents(".custom_bundle_wrapper")
        .find(".custom_bundle_row")
        .slice(2)
        .addClass("disable_row");
    } else {
      $(".mins").attr("disabled", false);
      // $("input[name=minutes").val("");
      $(".mins").removeAttr("checked");
      $(".valid_select").removeAttr("checked");

      datas = ajaxbundle("Destination");
      response = datas.responseJSON;
      // $(".minutes_row").empty();
      var predefined = ["10", "25", "50", "100", "500"];
      var dbresp = [];
      $.each(response.getminutes, function (i) {
        dbresp.push(response.getminutes[i].minutes);
      });
      let difference = predefined.filter((x) => !dbresp.includes(x));
      difference.forEach((q) => {
        $("input[type=radio][value=" + q + "]").prop("disabled", true);
      });

      $(".mins_row").removeClass("disable_row");
    }
  });

  $(".mins").change(function () {
    // $(".mins").removeAttr("checked");
    $(".user_tel").val("");
    $(".valid_select").removeAttr("checked");
    $(".user_tel_row").addClass("disable_row");
    $(".user_tel").val();
    $(".subscribe_btn_row").addClass("disable_row");

    $(".bundle_amount").empty();
    $(".bundle_amount").html("00");

    if (this.value == "") {
    } else {
      $(".valid_select").attr("disabled", false);

      datas = ajaxbundle("mins");
      response = datas.responseJSON;

      var predef = ["Daily", "Weekly", "Monthly"];
      var dbvresp = [];
      $.each(response.getvalidity, function (i) {
        dbvresp.push(response.getvalidity[i].validity);
      });
      let differencev = predef.filter((x) => !dbvresp.includes(x));
      differencev.forEach((q) => {
        $("input[type=radio][value=" + q + "]").prop("disabled", true);
      });

      $(".validity_row").removeClass("disable_row");
    }
  });

  $(".valid_select").change(function () {
    $(".user_tel").val("");
    $(".subscribe_btn_row").addClass("disable_row");

    if (this.value == "") {
    } else {
      $(".user_tel_row").removeClass("disable_row");

      datas = ajaxbundle("Price");
      response = datas.responseJSON;
      $(".bundle_amount").empty();
      $(".bundle_amount").html(response.price.recharge);
      $(".service_id").val(response.price.service_id);
    }
  });

  $(".done_btn").click(function () {
    $(".mera_bundle_loader").show();
    $(this).parents(".custom_bundle_wrapper").addClass("op_0");
    setTimeout(() => {
      datas = ajaxbundle("Subscribe");
      response = datas.responseJSON;
      if (response.status === "1") {
        $(".mera_bundle_loader").hide();
        $(".textMessages").html(response.getResponse);
        $(".msg_holder").show();
      } else {
        $(".labelError").html(response.getResponse);
      }
    }, 200);
  });

  $(".user_tel").on("input", function () {
    if (this.value.length == 12) {
      $(".subscribe_btn_row").removeClass("disable_row");
    } else {
      $(".subscribe_btn_row").addClass("disable_row");
      // $(this).parents(".package_row").next().addClass("d-none");
    }
  });

  // IDD Mera Apna Bundle ENd
});

function ajaxbundle(type) {
  $('input[name="mins"]:checked').val();
  var simtype = $('input[name="simtype"]:checked').val();
  var destination = $(".destination").val();
  var destination_text = $(".destination").text();
  var mins = $('input[name="minutes"]:checked').val();
  var valid = $('input[name="valid"]:checked').val();
  var user_tel = $(".user_tel").val();
  var service_id = $(".service_id").val();

  var breakout = destination_text.substring(
    destination_text.indexOf("(") + 1,
    destination_text.lastIndexOf(")")
  );
  var res = user_tel.split("-");
  number_code = res[0];
  mobile_number = res[1];

  var databundle = {
    mins: mins,
    destination: destination,
    breakout: breakout,
    simtype: simtype,
    user_tel: user_tel,
    mobile_number: mobile_number,
    number_code: number_code,
    service_id: service_id,
    valid_select: valid,
    type: type,
  };

  return $.ajax({
    url: "" + base_url + "Functions/getiddbundle",
    async: false,
    type: "POST",
    dataType: "json",
    // data: data,
    data: databundle,
    headers: {
      "X-Requested-With": "XMLHttpRequest",
    },
    success: function (data) { },
  });
}

// viewport function
function viewport() {
  var e = window,
    a = "inner";

  if (!("innerWidth" in window)) {
    a = "client";
    e = document.documentElement || document.body;
  }

  return {
    width: e[a + "Width"],
    height: e[a + "Height"],
  };
}
