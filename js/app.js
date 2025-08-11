'use strict'

var whiteLETImage   = './img/logo-leterago.png', 
    darkLETImage    = './img/logo-leterago.png'

var scrollToTop = $('#scrollToTop')
$(window).scroll(function() {
    if ($(window).scrollTop() > 300) {
        scrollToTop.addClass('show');
    } else {
        scrollToTop.removeClass('show');
    }
});

scrollToTop.on('click', function(e) {
    e.preventDefault();
    $('html, body').animate({scrollTop:0}, '300');
});

window.onload = function() {
    //  Loader
    jQuery('.dna-page-loader').hide()

    console.log(jQuery('.dna-extra-info-close'))
    jQuery('.dna-extra-info-close').on('click', function () {
        jQuery('.dna-extra-info-block').removeClass('active')
    })

    jQuery('.dna-extra-info').on('click', function () {
        jQuery('.dna-extra-info-block').addClass('active')
    })

    if (jQuery('.dna-extra-info-block.active').length === 1) {
        jQuery(document).on('keyup',function(evt) {
            if (evt.keyCode == 27) {
                jQuery('.dna-extra-info-block').removeClass('active')
            }
        })
    }


    $('.dropdown-menu a.dropdown-toggle').on('click', function(e) {
        if (!$(this).next().hasClass('show')) {
          $(this).parents('.dropdown-menu').first().find('.show').removeClass('show')
        }
        var $subMenu = $(this).next('.dropdown-menu')
        $subMenu.toggleClass('show')

        $(this).parents('li.nav-item.dropdown.show').on('hidden.bs.dropdown', function(e) {
          $('.dropdown-submenu .show').removeClass('show')
        })
        return false
    })
}

jQuery(function() {
    jQuery(window).on("scroll", function() {
        if(jQuery(window).scrollTop() > 200) {
            jQuery(".navbar.navbar-expand-lg").addClass("header-active")
            //jQuery('.navbar.navbar-expand-lg a img').attr('src', whiteLETImage)
        } else {
            //remove the background property so it comes transparent again (defined in your css)
           jQuery(".navbar.navbar-expand-lg").removeClass("header-active")
           //jQuery('.navbar.navbar-expand-lg a img').attr('src', darkLETImage)
        }
    })
})
