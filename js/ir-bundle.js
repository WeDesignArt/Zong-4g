// Soap Api Run List
//  1) queryDestinations
// Validities 7,15 and 30 days
//  2) queryMakeOwnOfferOptions ()
//  3)
//
// Fileds FOR IR
//Destinations	China (more to be added in upcoming months)
// Mins	Mins
// SMS	SMS
// Data	Data
// Validities 	7,15 and 30 days

$(function () {
  $(".user_tel").on("input", function () {
    $(".getminutes").empty();
    $(".getdata").empty();
    $(".getsms").empty();
    $(".destination").empty();
    $(".bundle_amount").empty();
    $(".bundle_amount").html("00");
    $(".textMessageserror").empty();
    $(".valid_select").removeAttr("checked");
    $(".destination_row").removeClass("disable_row");
    $(".validity_row").addClass("disable_row");
    $(".mins_row").addClass("disable_row");
    $(".subscribe_btn_row").addClass("disable_row");
    $(".data_row").addClass("disable_row");
    $(".sms_row").addClass("disable_row");
    $(".labelError").empty();
    if (this.value.length == 10) {
      response = iddajax("querydestinations");
      response = response.responseJSON;
      // console.log("response", response);
      if (response.status == 1) {
        getdestinations = response.getdestinations;
        $(".destination").append(
          '<option value="">Select Destination </option>'
        );
        $.each(getdestinations, function (i) {
          $(".destination").append(
            '<option value="' +
              getdestinations[i] +
              '">' +
              getdestinations[i] +
              "</option>"
          );
        });

        $(".destination_row").removeClass("disable_row");
      } else {
        $(".destination").append('<option value="">No Destination </option>');
        $(".labelError").html(response.msg);
        $(".destination_row").addClass("disable_row");
      }
    } else {
      $(".destination_row").addClass("disable_row");
    }
  });

  $(".destination").change(function () {
    $(".validity_row").addClass("disable_row");
    $(".mins_row").addClass("disable_row");
    $(".subscribe_btn_row").addClass("disable_row");
    $(".valid_select").removeAttr("checked");

    $(".data_row").addClass("disable_row");
    $(".sms_row").addClass("disable_row");
    $(".getdata").empty();
    $(".getsms").empty();

    $(".getminutes").empty();
    $(".bundle_amount").empty();
    $(".bundle_amount").html("00");
    $(".textMessageserror").empty();

    response = iddajax("querymakeownoffers_validity");
    response = response.responseJSON;
    console.log("response", response);

    getvalidity = response["getvalidity"];

    if (getvalidity) {
      $(".validity_list").empty();
      $.each(getvalidity, function (i) {
        $(".validity_list").append(
          '<input type="radio" value="' +
            getvalidity[i].VALIDITY_ID +
            '" class="btn-check valid_select " name="valid" id="btnradio' +
            getvalidity[i].VALIDITY_ID +
            '"> <label class="btn btn-outline-primary" for="btnradio' +
            getvalidity[i].VALIDITY_ID +
            '">' +
            getvalidity[i].VALIDITY_NAME +
            " </label>"
        );
      });
      $(".validity_row").removeClass("disable_row");
    } else {
      $(".validity_row").addClass("disable_row");
    }

    // if (this.value != "") {
    // } else {
    // }
  });

  jQuery(document).on("change", ".valid_select", function () {
    // $("#LangTable").on("click",".deletelanguage", function(){
    // jQuery(".valid_select").on("change", function () {
    // $(".valid_select").change(function () {
    var destination = $(".destination").val();
    var valid = $('input[name="valid"]:checked').val();
    console.log("valid", valid);
    var user_tel = $(".user_tel").val();
    $(".bundle_amount").empty();
    $(".bundle_amount").html("00");

    $(".data_row").addClass("disable_row");
    $(".sms_row").addClass("disable_row");
    $(".getdata").empty();
    $(".getsms").empty();

    $(".subscribe_btn_row").addClass("disable_row");
    $(".textMessageserror").empty();

    response = iddajax("irquerymakeownofferoptions");
    response = response.responseJSON;

    responseData = response.response_data;

    flat_volume = responseData["flat_volume"];
    getOffNetVoice = responseData["off_net_voice"];
    getSms = responseData["sms"];

    if (getOffNetVoice) {
      $(".mins_row").removeClass("disable_row");
      $(".getminutes").empty();
      $(".getminutes").append('<option value="">Select Minutes </option>');

      $.each(getOffNetVoice, function (i) {
        $(".getminutes").append(
          '<option value="' +
            getOffNetVoice[i].OPTION_VALUE +
            '">' +
            getOffNetVoice[i].OPTION_NAME +
            "</option>"
        );
      });
    }
    if (flat_volume) {
      console.log("flat_volume", flat_volume);
      $(".data_row").removeClass("disable_row");
      $(".getdata").empty();
      $(".getdata").append('<option value="">Select Data </option>');

      $.each(flat_volume, function (i) {
        $(".getdata").append(
          '<option value="' +
            flat_volume[i].OPTION_VALUE +
            '">' +
            flat_volume[i].OPTION_NAME +
            "</option>"
        );
      });
    }
    if (getSms) {
      $(".sms_row").removeClass("disable_row");
      $(".getsms").empty();
      $(".getsms").append('<option value="">Select Sms </option>');
      $.each(getSms, function (i) {
        $(".getsms").append(
          '<option value="' +
            getSms[i].OPTION_VALUE +
            '">' +
            getSms[i].OPTION_NAME +
            "</option>"
        );
      });
    }
  });

  $(".makeownofferprice").change(function () {
    $(".subscribe_btn_row").addClass("disable_row");
    $(".textMessageserror").empty();
    response = iddajax("querymakeownofferprice");
    response = response.responseJSON;
    console.log("response Price", response);
    $(".bundle_amount").empty();
    $(".bundle_amount").html("00");

    if (response.status == "1") {
      $(".bundle_amount").empty();
      $(".bundle_amount").html(
        response.response_data["RECHARGE_REQUIRED"] / 100
      );
      $(".subscribe_btn_row").removeClass("disable_row");
    } else {
      $(".subscribe_btn_row").addClass("disable_row");
    }
  });

  $(".done_btn").click(function () {
    $(this).parents(".custom_bundle_wrapper").addClass("op_0");
    $(".mera_bundle_loader").show();

    response = iddajax("subscribemakeownoffer");
    response = response.responseJSON;
    console.log("response", response);
    $(".textMessageserror").empty();

    if (response.status == 1) {
      // console.log("response.msg", response.msg);
      $(".textMessages").html(response.msg);
      $(".mera_bundle_loader").hide();
      $(".msg_holder").show();
    } else {
      $(".textMessageserror").html(response.msg);
      $(".mera_bundle_loader").hide();
      $(this).parents(".custom_bundle_wrapper").removeClass("op_0");
    }
  });
});

function iddajax(type) {
  var destination = $(".destination").val();
  var getminutes = $(".getminutes").val();
  var valid = $('input[name="valid"]:checked').val();
  var user_tel = $(".user_tel").val();
  var sms = $(".getsms").val();
  var flat_volume = $(".getdata").val();

  var databundle = {
    bundle_type: "IR",
    access_num: user_tel,
    destination_country: destination,
    off_net_voice: getminutes,
    validity_id: valid,
    flat_volume: flat_volume,
    sms: sms,
  };
  console.log("databundle", databundle);

  return $.ajax({
    url: "" + base_url + "Functions/" + type,
    async: false,
    type: "POST",
    dataType: "json",
    // data: data,
    data: databundle,
    headers: {
      "X-Requested-With": "XMLHttpRequest",
    },
    success: function (data) {},
  });
}
