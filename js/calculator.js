$(document).ready(function(){
	var maxValue = 2048;
	var boxHeight = 300;
	initMarkers(maxValue);
	var chosen = $('#estimation-type').val();
	var home = "https://www.zong.com.pk/value-added-services/mobile-internet";
	$('input:radio').change(function(){
	$('.active').removeClass('active').addClass('inactive');
	var device = $('input[name="device"]:checked').val();
	$('#'+device).removeClass('inactive').addClass('active');
	$('.active-leg').removeClass('active-leg').addClass('inactive-leg');
	$('#'+device+'device').addClass('active-leg').removeClass('inactive-leg');
	reset();
	}
	);
	$('#estimation-type').change(function() {
	var el = $(this);
	$('.om-estimation').hide();
	var estType = $('option:selected', el).val();
	$('.om-'+estType).show();
	chosen = $('#estimation-type').val();
	reset();
	}
	);
	var dpckg = [{
	"pckg_id":"1","pckg_name":"Mini","pckg_vol":"4 MB","pckg_price":"4","pckg_min_range":"1","pckg_max_range":"4","pckg_unit":"MB","pckg_type":"daily","pckg_url":"\/internet-packages\/daily-packages","pckg_code":"SMS 'mini' to 6464 "}
	,{
	"pckg_id":"12","pckg_name":"Daily Premium","pckg_vol":"80 MB","pckg_price":"20","pckg_min_range":"31","pckg_max_range":"2399","pckg_unit":"MB","pckg_type":"daily","pckg_url":"\/internet-packages\/daily-packages ","pckg_code":"SMS 'dp' to 6464"}
	,{
	"pckg_id":"11","pckg_name":"Daily Basic","pckg_vol":"30 MB","pckg_price":"10","pckg_min_range":"5","pckg_max_range":"30","pckg_unit":"MB","pckg_type":"daily","pckg_url":"\/internet-packages\/daily-packages ","pckg_code":"SMS 'db' to 6464"}
	];
	var wpckg = [{
	"pckg_id":"13","pckg_name":"Weekly Premium","pckg_vol":"280 MB","pckg_price":"70\/week","pckg_min_range":"1","pckg_max_range":"280","pckg_unit":"MB","pckg_type":"weekly","pckg_url":"\/internet-packages\/weekly-packages","pckg_code":"SMS 'weekly' to 6464"}
	];
	var mpckg = [{
	"pckg_id":"19","pckg_name":"Monthly Premium - 10 GB","pckg_vol":"10 GB","pckg_price":"1500","pckg_min_range":"4097","pckg_max_range":"18503.68","pckg_unit":"MB","pckg_type":"monthly","pckg_url":"\/internet-packages\/monthly-packages","pckg_code":"SMS 'm10gb' to 6464 "}
	,{
	"pckg_id":"18","pckg_name":"Monthly Premium - 4 GB","pckg_vol":"4 GB ","pckg_price":"650","pckg_min_range":"2049","pckg_max_range":"4096","pckg_unit":"MB","pckg_type":"monthly","pckg_url":"\/internet-packages\/monthly-packages","pckg_code":"SMS 'm4gb' to 6464"}
	,{
	"pckg_id":"16","pckg_name":"Monthly Premium - 1 GB","pckg_vol":"1 GB","pckg_price":"250","pckg_min_range":"501","pckg_max_range":"1024","pckg_unit":"MB","pckg_type":"monthly","pckg_url":"\/internet-packages\/monthly-packages","pckg_code":"SMS 'm1gb' to 6464"}
	,{
	"pckg_id":"14","pckg_name":"Monthly Mini - 150 MB","pckg_vol":"150 MB","pckg_price":"50","pckg_min_range":"1","pckg_max_range":"150","pckg_unit":"MB","pckg_type":"monthly","pckg_url":"\/internet-packages\/monthly-packages","pckg_code":"SMS 'm150mb' to 6464"}
	,{
	"pckg_id":"17","pckg_name":"Monthly Premium - 2 GB","pckg_vol":"2 GB","pckg_price":"350","pckg_min_range":"1025","pckg_max_range":"2048","pckg_unit":"MB","pckg_type":"monthly","pckg_url":"\/internet-packages\/monthly-packages","pckg_code":"SMS 'm2gb' to 6464"}
	,{
	"pckg_id":"15","pckg_name":"Monthly Basic - 500 MB","pckg_vol":"500 MB","pckg_price":"150","pckg_min_range":"151","pckg_max_range":"500","pckg_unit":"MB","pckg_type":"monthly","pckg_url":"\/internet-packages\/monthly-packages","pckg_code":"SMS 'm500mb' to 6464"}
	];
	var usage = [{
	"us_id":"57","us_value":4096,"us_ques":"8","us_dev":"1"}
	,{
	"us_id":"56","us_value":15360,"us_ques":"7","us_dev":"1"}
	,{
	"us_id":"38","us_value":"300","us_ques":"6","us_dev":"2"}
	,{
	"us_id":"46","us_value":"300","us_ques":"6","us_dev":"3"}
	,{
	"us_id":"55","us_value":"500","us_ques":"1","us_dev":"1"}
	,{
	"us_id":"37","us_value":"20","us_ques":"5","us_dev":"2"}
	,{
	"us_id":"45","us_value":"35","us_ques":"5","us_dev":"3"}
	,{
	"us_id":"36","us_value":2048,"us_ques":"4","us_dev":"2"}
	,{
	"us_id":"44","us_value":3072,"us_ques":"4","us_dev":"3"}
	,{
	"us_id":"54","us_value":"500","us_ques":"2","us_dev":"1"}
	,{
	"us_id":"35","us_value":5120,"us_ques":"3","us_dev":"2"}
	,{
	"us_id":"43","us_value":5120,"us_ques":"3","us_dev":"3"}
	,{
	"us_id":"53","us_value":4096,"us_ques":"3","us_dev":"1"}
	,{
	"us_id":"34","us_value":"500","us_ques":"2","us_dev":"2"}
	,{
	"us_id":"42","us_value":"500","us_ques":"2","us_dev":"3"}
	,{
	"us_id":"52","us_value":2048,"us_ques":"4","us_dev":"1"}
	,{
	"us_id":"33","us_value":"500","us_ques":"1","us_dev":"2"}
	,{
	"us_id":"41","us_value":"500","us_ques":"1","us_dev":"3"}
	,{
	"us_id":"51","us_value":"20","us_ques":"5","us_dev":"1"}
	,{
	"us_id":"50","us_value":"300","us_ques":"6","us_dev":"1"}
	,{
	"us_id":"39","us_value":15360,"us_ques":"7","us_dev":"2"}
	,{
	"us_id":"40","us_value":5120,"us_ques":"8","us_dev":"2"}
	,{
	"us_id":"47","us_value":15360,"us_ques":"7","us_dev":"3"}
	,{
	"us_id":"48","us_value":15360,"us_ques":"8","us_dev":"3"}
	,{
	"us_id":"49","us_value":null,"us_ques":null,"us_dev":"0"}
	];
	var config = {
	'.chosen-select'           : {
	}
	,
	'.chosen-select-deselect'  : {
	allow_single_deselect:true}
	,
	'.chosen-select-no-single' : {
	disable_search_threshold:10}
	,
	'.chosen-select-no-results': {
	no_results_text:'Oops, nothing found!'}
	,
	'.chosen-select-width'     : {
	width:"95%"}
	}
	for (var selector in config) {
	$(selector).chosen(config[selector]);
	}
	for(i=1;i<9;i++){
	var divNameDaily = "#ques-daily-"+i;
	var divNameWeekly = "#ques-weekly-"+i;
	var divNameMonthly = "#ques-monthly-"+i;
	$(divNameDaily).slider({
	value: 0
	}
	).on('slideStop', function(ev) {
	dailyCalculate()}
	);
	$(divNameWeekly).slider({
	value: 0
	}
	).on('slideStop', function(ev) {
	weeklyCalculate()}
	);
	$(divNameMonthly).slider({
	value: 0
	}
	).on('slideStop', function(ev) {
	monthlyCalculate()}
	);
	}
	function dailyCalculate(){
	var device = $('input[name="device"]:checked').val();
	$('#'+device).removeClass('inactive').addClass('active');
	if( typeof(device) != 'undefined' ) {
	var total_usage = new Number(0);
	$('.scroller-daily').each(function(index, element) {
	var elem = $(this);
	var slide_ques = elem.data('question');
	for( x in usage ) {
	if( (usage[x].us_ques == slide_ques) && (usage[x].us_dev == device) ) {
	var calcVal = new Number(0);
	calcVal = parseInt((parseInt(usage[x].us_value)*parseInt(elem.val()))/1024);
	total_usage += calcVal;
	}
	if(calcVal < 1){
	$('#plan_name').text('-----');
	$('#you_get').text('-----');
	$('#you_pay').text('-----');
	$('#code').text('-----');
	$("#vdetails").hide();
	}
	if(total_usage < 2){
	$('#plan_name').text(dpckg[0].pckg_name);
	$('#you_get').text(dpckg[0].pckg_vol);
	$('#you_pay').text('RS.'+dpckg[0].pckg_price+'/day');
	$('#code').text(dpckg[0].pckg_code);
	$("#details").prop("href", home + dpckg[0].pckg_url);
	$("#vdetails").show();
	}
	}
	}
	);
	if(total_usage > 2048){
	var diffFromMax = total_usage - maxValue;
	var diffPercent = (diffFromMax / maxValue)*100;
	maxValue = total_usage + 1024;
	}
	else {
	maxValue = 2048;
	}
	initMarkers(maxValue);
	var divider = maxValue/boxHeight;
	var pos = parseInt(total_usage/divider);
	$('#flag').animate({
	"bottom": pos + "px"}
	, "slow","expo");
	$('#right').animate({
	"height": pos + "px"}
	, "slow", "linear");
	if(total_usage > 1024){
	var total_divide = total_usage/1024;
	$('.om-calc-result').html(Math.round(total_divide * 100)/100+' '+'GB');
	}
	else{
	$('.om-calc-result').html(total_usage+' '+'MB');
	}
	if(chosen == "daily"){
	if(total_usage > 80){
	for(i in mpckg) {
	if(total_usage >= mpckg[i].pckg_min_range && total_usage <= mpckg[i].pckg_max_range){
	$('#plan_name').text(mpckg[i].pckg_name);
	$('#you_get').text(mpckg[i].pckg_vol);
	$('#you_pay').text('RS.'+mpckg[i].pckg_price+'/month');
	$('#code').text(mpckg[i].pckg_code);
	$("#details").prop("href", home + mpckg[i].pckg_url);
	$("#vdetails").show();
	}
	}
	}
	else{
	for(i in dpckg) {
	if(total_usage >= dpckg[i].pckg_min_range && total_usage <= dpckg[i].pckg_max_range){
	$('#plan_name').text(dpckg[i].pckg_name);
	$('#you_get').text(dpckg[i].pckg_vol);
	$('#you_pay').text('RS.'+dpckg[i].pckg_price+'/day');
	$('#code').text(dpckg[i].pckg_code);
	$("#details").prop("href", home + dpckg[i].pckg_url);
	$("#vdetails").show();
	}
	}
	}
	}
	}
	else {
	alert('Please select your device.');
	}
	}
	function weeklyCalculate(){
	var device = $('input[name="device"]:checked').val();
	$('#'+device).removeClass('inactive').addClass('active');
	if( typeof(device) != 'undefined' ) {
	var total_usage = new Number(0);
	$('.scroller-weekly').each(function(index, element) {
	var elem = $(this);
	var slide_ques = elem.data('question');
	for( x in usage ) {
	if( (usage[x].us_ques == slide_ques) && (usage[x].us_dev == device) ) {
	var calcVal = new Number(0);
	calcVal = parseInt((parseInt(usage[x].us_value)*parseInt(elem.val()))/1024);
	total_usage += calcVal;
	}
	if(calcVal < 1){
	$('#plan_name').text('-----');
	$('#you_get').text('-----');
	$('#you_pay').text('-----');
	$('#code').text('-----');
	$("#vdetails").hide();
	}
	if(total_usage < 2){
	$('#plan_name').text(wpckg[0].pckg_name);
	$('#you_get').text(wpckg[0].pckg_vol);
	$('#you_pay').text('RS.'+wpckg[0].pckg_price);
	$('#code').text(wpckg[0].pckg_code);
	$("#details").prop("href", home + wpckg[0].pckg_url);
	$("#vdetails").show();
	}
	}
	}
	);
	if(total_usage > 2048){
	if(total_usage < 10240){
	var diffFromMax = total_usage - maxValue;
	var diffPercent = (diffFromMax / maxValue)*100;
	maxValue = total_usage + 1024;
	$('#message').hide();
	}
	else{
	$('#message').show();
	}
	//var diffFromMax = total_usage - maxValue;
	//var diffPercent = (diffFromMax / maxValue)*100;
	//maxValue = total_usage + 1024;
	}
	else {
	maxValue = 2048;
	}
	initMarkers(maxValue);
	var divider = maxValue/boxHeight;
	var pos = parseInt(total_usage/divider);
	$('#flag').animate({
	"bottom": pos + "px"}
	, "slow","expo");
	$('#right').animate({
	"height": pos + "px"}
	, "slow", "linear");
	if(total_usage > 1024){
	var total_divide = total_usage/1024;
	$('.om-calc-result').html(Math.round(total_divide * 100)/100+' '+'GB');
	}
	else{
	$('.om-calc-result').html(total_usage+' '+'MB');
	}
	if(chosen == "weekly"){
		
	if(total_usage > 280){
	for(i in mpckg) {
	if(total_usage >= mpckg[i].pckg_min_range && total_usage <= mpckg[i].pckg_max_range){
	$('#plan_name').text(mpckg[i].pckg_name);
	$('#you_get').text(mpckg[i].pckg_vol);
	$('#you_pay').text('RS.'+mpckg[i].pckg_price+'/month');
	$('#code').text(mpckg[i].pckg_code);
	$("#details").prop("href", home + mpckg[i].pckg_url);
	$("#vdetails").show();
	}
	}
	}
	else{
	for(i in wpckg) {
	if(total_usage >= wpckg[i].pckg_min_range && total_usage <= wpckg[i].pckg_max_range){
	$('#plan_name').text(wpckg[i].pckg_name);
	$('#you_get').text(wpckg[i].pckg_vol);
	$('#you_pay').text('RS.'+wpckg[i].pckg_price);
	$('#code').text(wpckg[i].pckg_code);
	$("#details").prop("href", home + wpckg[i].pckg_url);
	$("#vdetails").show();
	}
	}
	}
	}
	}
	else {
	alert('Please select your device.');
	}
	}
	function monthlyCalculate(){
	var device = $('input[name="device"]:checked').val();
	$('#'+device).removeClass('inactive').addClass('active');
	if( typeof(device) != 'undefined' ) {
	var total_usage = new Number(0);
	$('.scroller-monthly').each(function(index, element) {
	var elem = $(this);
	var slide_ques = elem.data('question');
	for( x in usage ) {
	if( (usage[x].us_ques == slide_ques) && (usage[x].us_dev == device) ) {
	var calcVal = new Number(0);
	calcVal = parseInt((parseInt(usage[x].us_value)*parseInt(elem.val()))/1024);
	total_usage += calcVal;
	}
	if(calcVal == 0){
	$('#plan_name').text('-----');
	$('#you_get').text('-----');
	$('#you_pay').text('-----');
	$('#code').text('-----');
	$("#vdetails").hide();
	}
	if(total_usage < 2){
	$('#plan_name').text(mpckg[0].pckg_name);
	$('#you_get').text(mpckg[0].pckg_vol);
	$('#you_pay').text('RS.'+mpckg[0].pckg_price+'/month');
	$('#code').text(mpckg[0].pckg_code);
	$("#details").prop("href", home + mpckg[0].pckg_url);
	$("#vdetails").show();
	}
	}
	}
	);
	if(total_usage > 2048){
	if(total_usage < 10240){
	var diffFromMax = total_usage - maxValue;
	var diffPercent = (diffFromMax / maxValue)*100;
	maxValue = total_usage + 1024;
	$('#message').hide();
	}
	else{
	$('#message').show();
	maxValue = 10240;
	}
	//var diffFromMax = total_usage - maxValue;
	//var diffPercent = (diffFromMax / maxValue)*100;
	//maxValue = total_usage + 1024;
	}
	else {
	maxValue = 9216;
	}
	initMarkers(maxValue);
	var divider = maxValue/boxHeight;
	var pos = parseInt(total_usage/divider);
	$('#flag').animate({
	"bottom": pos + "px"}
	, "slow","expo");
	$('#right').animate({
	"height": pos + "px"}
	, "slow", "linear");
	if(total_usage > 1024){
	var total_divide = total_usage/1024;
	$('.om-calc-result').html(Math.round(total_divide * 100)/100+' '+'GB');
	}
	else{
	$('.om-calc-result').html(total_usage+' '+'MB');
	}
	if(chosen == "monthly"){
	for(i in mpckg) {
	if(total_usage >= mpckg[i].pckg_min_range && total_usage <= mpckg[i].pckg_max_range){
	$('#plan_name').text(mpckg[i].pckg_name);
	$('#you_get').text(mpckg[i].pckg_vol);
	$('#you_pay').text('RS.'+mpckg[i].pckg_price+'/month');
	$('#code').text('RS.'+mpckg[i].pckg_code);
	$("#details").prop("href", home + mpckg[i].pckg_url);
	$("#vdetails").show();
	}
	}
	}
	}
	else {
	alert('Please select your device.');
	}
	}
	$('.om-reset').click(function(){
	reset();
	}
	);
	function initMarkers(maxValue)
	{
	var minValue = 0;
	var counter = maxValue/10;
	$('.marker').each(function() {
	var elm = $(this);
	var calcV = Math.round(minValue + counter);
	if( calcV >= 1024 ) {
	$('span', elm).text(Math.round((calcV/1024)*10)/10+ ' GB');
	}
	else {
	$('span', elm).text(calcV+ ' MB');
	}
	minValue += counter;
	}
	);
	}
	function reset(){
	$('#right').animate({
	"height": "0px"}
	, "slow", "linear");
	for(i=1;i<9;i++){
	var divNameDaily = "#ques-daily-"+i;
	var divNameWeekly = "#ques-weekly-"+i;
	var divNameMonthly = "#ques-monthly-"+i;
	$(divNameDaily).slider('setValue', 0);
	$(divNameWeekly).slider('setValue', 0);
	$(divNameMonthly).slider('setValue', 0);
	}
	//$('.scroller-monthly').slider('setValue', 0);
	//$('.scroller-weekly').slider('setValue', 0);
	// $('.scroller-daily').slider('setValue', 0);
	$('.om-calc-result').html("0"+' MB');
	$('#plan_name').text('-----');
	$('#you_get').text('-----');
	$('#you_pay').text('-----');
	$('#code').text('-----');
	$('#message').hide();
	$("#vdetails").hide();
	return false;
	}
	}
	);

	$(document).ready(function(){
	$("#dc3g").click(function(){
	$( ".om-4g-btn" ).removeClass( "om-live" );
	$( ".om-3g-btn" ).addClass( "om-live" )
	$('#embed_4g_dc').load('https://www.zong.com.pk/data_calculator/3g.php');
	}
	);
	$("#dc4g").click(function(){
	$( ".om-3g-btn" ).removeClass( "om-live" );
	$( ".om-4g-btn" ).addClass( "om-live" )
	$('#embed_4g_dc').load('https://www.zong.com.pk/data_calculator/4g.php');
	}
	);
	}
	);