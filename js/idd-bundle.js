$(function () {
	$(".user_tel").on("input", function () {
		if (this.value.length == 10) {
			$(".labelError").empty();
			$(".destination").empty();
			$(".bundle_amount").empty();
			$(".bundle_amount").html("00");
			$(".textMessageserror").empty();

			// $(".valid_select").empty();
			$(".valid_select").removeAttr("checked");

			$(".destination_row").removeClass("disable_row");
			$(".validity_row").addClass("disable_row");
			$(".mins_row").addClass("disable_row");
			$(".subscribe_btn_row").addClass("disable_row");

			response = iddajax("querydestinations");
			response = response.responseJSON;
			if (response.status == 1) {
				getdestinations = response.getdestinations;
				$(".destination").append(
					'<option value="">Select Destination </option>'
				);
				$.each(getdestinations, function (i) {
					$(".destination").append(
						'<option value="' +
							getdestinations[i].DESTINATION_COUNTRY +
							'">' +
							getdestinations[i].DESTINATION_COUNTRY +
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
		$(".getminutes").empty();
		$(".bundle_amount").empty();
		$(".bundle_amount").html("00");
		$(".textMessageserror").empty();

		if (this.value != "") {
			$(".validity_row").removeClass("disable_row");
		} else {
			$(".validity_row").addClass("disable_row");
		}
	});

	$(".valid_select").change(function () {
		var destination = $(".destination").val();
		var valid = $('input[name="valid"]:checked').val();
		var user_tel = $(".user_tel").val();
		$(".bundle_amount").empty();
		$(".bundle_amount").html("00");
		$(".subscribe_btn_row").addClass("disable_row");
		$(".textMessageserror").empty();

		response = iddajax("querymakeownofferoptions");
		response = response.responseJSON;
		getmins = response.response_data;
		if (response.response_data) {
			$(".mins_row").removeClass("disable_row");
			$(".getminutes").empty();
			$(".getminutes").append('<option value="">Select Minutes </option>');
			$.each(getmins, function (i) {
				$(".getminutes").append(
					'<option value="' +
						getmins[i].OPTION_VALUE +
						'">' +
						getmins[i].OPTION_NAME +
						"</option>"
				);
			});
		} else {
			$(".getminutes").empty();
			$(".getminutes").append('<option value="">No Bundle Available</option>');
			$(".mins_row").addClass("disable_row");
		}
	});

	$(".getminutes").change(function () {
		$(".subscribe_btn_row").addClass("disable_row");
		$(".textMessageserror").empty();
		response = iddajax("querymakeownofferprice");
		response = response.responseJSON;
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
		$(".mera_bundle_loader").show();
		response = iddajax("subscribemakeownoffer");
		response = response.responseJSON;
		console.log("response", response);
		$(".textMessageserror").empty();

		if (response.status == 1) {
			$(".textMessageserror").html(response.msg);
			$(".mera_bundle_loader").hide();
			$(".msg_holder").show();
		} else {
			$(".textMessageserror").html(response.msg);
			$(".mera_bundle_loader").hide();
		}
	});
});

function iddajax(type) {
	var destination = $(".destination").val();
	var getminutes = $(".getminutes").val();
	var valid = $('input[name="valid"]:checked').val();
	var user_tel = $(".user_tel").val();

	var databundle = {
		bundle_type: "IDD",
		off_net_voice: getminutes,
		destination_country: destination,
		validity_id: valid,
		access_num: user_tel,
		access_num: user_tel,
	};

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
