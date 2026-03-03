
function detectBrowser() {
  var userAgent = navigator.userAgent;
  var browserName;
  var browserImage;

  if (userAgent.match(/edg/i)) {
    browserName = "Edge";
    browserImage = "edge.svg"; // Ensure this path is correct
  } else if (userAgent.match(/opr\//i) || userAgent.match(/opera/i)) {
    browserName = "Opera";
    browserImage = "opera.svg"; // Ensure this path is correct
  } else if (userAgent.match(/chrome|chromium|crios/i)) {
    browserName = "Chrome";
    browserImage = "chrome.svg"; // Ensure this path is correct
  } else if (userAgent.match(/firefox|fxios/i)) {
    browserName = "Firefox";
    browserImage = "firefox.svg"; // Ensure this path is correct
  } else if (userAgent.match(/safari/i) && !userAgent.match(/chrome|chromium|crios/i)) {
    browserName = "Safari";
    browserImage = "safari-ios.svg"; // Ensure this path is correct
  } else {
    browserName = "Browser";
    browserImage = "browser.svg"; // Default or unknown browser image
  }

  return { name: browserName, image: browserImage };
}

var browserInfo = detectBrowser();
console.log(document.getElementById('browserName')); // This should not be null

document.getElementById('browserName').textContent = "" + browserInfo.name;
if (browserInfo.image) {
  document.getElementById('browserImage').src = "https://www.zong.com.pk/assets/images/" + browserInfo.image; // Adjust the path as necessary
  document.getElementById('browserImage').alt = browserInfo.name + " Image";
}



$('.pushDataLayer').click(function (event) {
  event.preventDefault(); // Prevent the link from redirecting
  window.dataLayer = window.dataLayer || [];
  var url = window.location.href;
  var name = $(this).attr('data-name');
  var location_data = $(this).attr('data-location');
  var href = $(this).attr('data-href');


  dataLayer.push({
    'type': 'click',
    'event': 'gtm.click',
    'name': name,
    'url': href,
    'location': location_data
  });
  window.location.href = href;

  // $.ajax({
  //   url: "" + base_url + "Functions/getticker",
  //   type: "POST",
  //   dataType: "json",
  //   headers: {
  //     "X-Requested-With": "XMLHttpRequest",
  //   },
  //   success: function (data) {
  //     console.log("data", data);
  //     },
  // });



  console.log('dataLayer', dataLayer);
})

function pushDataLayer(event, type, name, location) {
  event.preventDefault(); // Prevent the link from redirecting
  window.dataLayer = window.dataLayer || [];


  dataLayer.push({
    'type': 'click',
    'name': name,
    'url': url,
    'location': location_data
  });
  console.log('dataLayer', dataLayer);
  var url = window.location.href;

}


function checkCookie() {
  var cookies = document.cookie.split(';');
  for (var i = 0; i < cookies.length; i++) {
    var cookie = cookies[i].trim();
    var cookiePair = cookie.split('=');
    if (cookiePair[0] === 'hideFlyout' && cookiePair[1] === 'true') {
      return true;
    }
  }
  return false;
}



function updateUIBasedOnCookie() {
  if ($(window).width() < 575) {
    console.log('Less Than 575');
    if (checkCookie()) {
      $('html').removeClass('checkmobileApp');
      console.log('Cookie found - checkmobileApp class removed');
    } else {
      $('.app_flyout_section').removeClass('d-none');
      $('html').addClass('checkmobileApp');

      console.log('No cookie found - app_flyout_section shown');
    }
  } else {
    console.log('Greater Than 575');
  }
}


jQuery(document).ready(function ($) {

  updateUIBasedOnCookie();


  $('html').addClass('checkmobileApp');
  $('.app_flyout').removeClass('d-none');

  $('.Continuebrowser').click(function () {

    //   var now = new Date();
    // var time = now.getTime();
    // time += 2 * 60 * 1000; // Set the expiration to 2 minutes from now
    // now.setTime(time);



    // var now = new Date();
    //   var time = now.getTime();
    //   time += 3600 * 1000 * 6; // Set the expiration to 6 hours from now
    //   now.setTime(time);





    var now = new Date();
    var time = now.getTime();
    time += 3600 * 1000 * 0.5; // Set the expiration to 30 minutes from now
    now.setTime(time);




    // Setting a cookie named "hideFlyout" that expires in 6 hours
    document.cookie = 'hideFlyout=true; expires=' + now.toUTCString() + '; path=/';

    // Optional: Add logic to hide the section or redirect the user as needed
    $('.app_flyout').hide(); // Example: hide the section
    $('html').removeClass('checkmobileApp');

  });




  $('.phonemask_feedback').mask('0000-0000000');

  if ($(".call_feedback_click").length > 0) {
    $('.call_feedback_click').click(function () {
      $('.feedback_area').toggleClass('active');
      // $('body').toggleClass('height_flow');
    });
  }
  if ($(".close_feedback").length > 0) {

    $('.close_feedback').click(function () {
      $('.feedback_area').removeClass('active');
      // $('body').toggleClass('height_flow');
    });
  }

  $("#validate").validate({
    onkeyup: false,
    focusInvalid: false,
    rules: {
      score: {
        required: true,
      },

      messages: {
        score: "Please select Score",

      }

    },
    submitHandler: function (form) {
      var dataString = $('#validate').serialize();
      var rating = $("input[name='score']:checked").val();

      $.ajax({
        type: "POST",
        url: "https://www.zong.com.pk/functions/user_experience?type=feedback&rating = " +
          rating + "",
        async: true,
        data: dataString,
        success: function (response) {
          var response = JSON.parse(response);
          console.log('====================================');
          console.log('response', response);
          console.log('====================================');
          if (response.status == '1') {
            $('#validate').hide();
            $('.alertmessage').show();

          } else {
            $('#validate').show();
            $('.alertmessage').hide();

            console.log('error');

          }


        }
      });
    }

  });

  $.ajax({
    url: "https://www.zong.com.pk/functions/getticker",
    type: "POST",
    dataType: "json",
    success: function (data) {
      // console.log("data", data);
      if (data.status == 1) {
        getticker = data.getticker;
        size = getticker.length;
        if (size == 0) { } else {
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

    error: function (request, status, error) {
    }

  });
});
AOS.init({
  duration: 1200
});




