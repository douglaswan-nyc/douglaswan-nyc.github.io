
function home_getTopBar(jqobj) {
	jqobj.html('<a href="op.html">Home</a>'+
			       '<a href="portfolio.html">Portfolio</a>'+
			       '<a href="resume.html">R&eacute;sum&eacute;</a>'+
			       '<a href="references.html">References</a>'+
			       '<a href="extras.html">Extras</a>');
}

function home_setupPopupIFrame() {
	var modalPopup = $('<div>', {
		class: 'modalPopup'
  }).appendTo('body');
  modalPopup.hide();
  
  var modalBackground = $('<div>', {
		class: 'modalBackground'
  }).appendTo(modalPopup);
  
  $('.modalBackground').on("click", function (e) {
		modalPopup.hide();
		$('#popupframe').attr('src', 'about:blank');
	});
  
	var popupFrame = $('<iframe>', {
    src: 'about:blank',
    id: 'popupframe',
    name: 'popupframe',
    frameborder: 0,
    scrolling: 'yes'
  }).appendTo(modalPopup);
   
  $('.popup-link').on("click", function (e) {
		modalPopup.show();
	});
};

function testCommon(txt) {
	console.debug(txt);
}

//# sourceURL=common.js
