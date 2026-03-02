// svg icons support ie11
(function(){
	svg4everybody();
}());

// select
$(document).ready(function() {
	$('.select').niceSelect();
});

// page
(function (){
	const page = $('.js-page'),
		nav = $('.js-nav'),
		head = nav.find('.js-nav-head'),
		body = nav.find('.js-nav-body'),
		bg = $('.js-bg');
	head.on('click', function () {
		$(this).parents('.js-nav').toggleClass('active');
		bg.toggleClass('show');
	});
	bg.on('click', function () {
		nav.removeClass('active');
		bg.removeClass('show');
	});
	body.on('click', function (e) {
		e.stopPropagation();
	});
}());

// dropdown
(function() {
    const dropdowns = $('.js-dropdown');
    dropdowns.each(function(){
        let dropdown = $(this);
            head = dropdown.find('.js-dropdown-head'),
            body = dropdown.find('.js-dropdown-body');
        head.on('click', function(e){
            e.stopPropagation();
            e.preventDefault();
            if(!dropdown.hasClass('active')){
                dropdowns.removeClass('active');
                dropdown.addClass('active');
            }else{
                dropdowns.removeClass('active');
            }
        });
        body.on('click', function(e){
            e.stopPropagation();
        });
        $('body').on('click', function(){
            dropdowns.removeClass('active');
        });
    });
}());

// calendar
(function () {
	$('.calendar__event, .calendar__add').on('click', function(e){
		e.preventDefault();
		$('.widgets').addClass('show');
	});

	$('.widgets__close').on('click', function(){
		$('.widgets').removeClass('show');
	});

	$(document).on('change', '#datepicker', function() {
		$('.widgets').addClass('show');
	});

}());

$('.boards__add').on('click', function(e){
	e.preventDefault();
	$(this).hide();
	$(this).next().show();
});

// show notifications and profile info
(function() {
	const user = $('.header__user'),
		  notificationBtn = $('.header__notifications'),
		  profile = $('.profile'),
		  notifications = $('.notifications'),
		  more = $('.header__more'),
		  widgets = $('.widgets, .settings__sidebar');

	user.on('click', function(e){
		e.preventDefault();
		e.stopPropagation();
		profile.toggleClass('visible');
		notifications.removeClass('visible');
		widgets.removeClass('visible');

		if (window.matchMedia("(max-width: 767px)").matches) {
			$('body').addClass('no-scroll');
			$('html').addClass('no-scroll');
		}
	});

	notificationBtn.on('click', function(e){
		e.preventDefault();
		e.stopPropagation();
		notifications.toggleClass('visible');
		profile.removeClass('visible');
		widgets.removeClass('visible');

		if (window.matchMedia("(max-width: 767px)").matches) {
			$('body').addClass('no-scroll');
			$('html').addClass('no-scroll');
		}
	});

	more.on('click', function(e){
		e.preventDefault();
		e.stopPropagation();
		widgets.toggleClass('visible');
		profile.removeClass('visible');
		notifications.removeClass('visible');

		if (window.matchMedia("(max-width: 767px)").matches) {
			$('body').addClass('no-scroll');
			$('html').addClass('no-scroll');
		}
	});

	profile.on('click', function(e){
		e.stopPropagation();
	});

	notifications.on('click', function(e){
		e.stopPropagation();
	});

	widgets.on('click', function(e){
		e.stopPropagation();
	});

	$('body').on('click', function(){
		notifications.removeClass('visible');
		profile.removeClass('visible');
		widgets.removeClass('visible');
	});

	$('.settings__close, .widgets__close, .notifications__close, .profile__close').on('click', function(){
		notifications.removeClass('visible');
		profile.removeClass('visible');
		widgets.removeClass('visible');

		if (window.matchMedia("(max-width: 767px)").matches) {
			$('body').removeClass('no-scroll');
			$('html').removeClass('no-scroll');
		}
	});

	$('.header__toggle').on('click', function(e){
		$('.header__search').slideToggle();
	});

}());

// chat
(function(){
	$('.chat__nav .chat__link').on('click', function(e) {
		e.preventDefault();
		$('.chat__nav .chat__link').removeClass('active');
		$(this).addClass('active');
	});

	$('.chat__group .chat__link, .chat__user').on('click', function(e) {
		e.preventDefault();
		$('.messenger').addClass('visible');
	});

	$('.messenger__back').on('click', function() {
		$('.messenger').removeClass('visible');
	});

	$('.inbox__item').on('click', function(e) {
		e.preventDefault();
		$('.message').addClass('visible');
	});

	$('.message__back').on('click', function() {
		$('.message').removeClass('visible');
	});
}());

// datepicker
$( function() {
	$( "#datepicker" ).datepicker({
		showOtherMonths: true,
		selectOtherMonths: true
	});
});

// toggle body theme
(function () {
    const switchTheme = $('.js-switch-theme'),
          body = $('body');

    switchTheme.on('change', function(){
        if (!body.hasClass('dark')){
            body.addClass('dark');
            localStorage.setItem('darkMode', "on");
        }else{
            body.removeClass('dark');
            localStorage.setItem('darkMode', "off");
        }
    });
}());

$( document ).ready(function() {
	const containerScroll = $(".messenger");
	if (containerScroll.length) {
		containerScroll.scrollTop(containerScroll[0].scrollHeight);
	}
});

let vh = window.innerHeight * 0.01;
document.documentElement.style.setProperty('--vh', `${vh}px`);