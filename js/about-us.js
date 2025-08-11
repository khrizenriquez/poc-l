'use strict'

document.addEventListener('DOMContentLoaded', function () {
    jQuery('.page-general-margin').each(function (index, element) {
        jQuery(element).find('p').addClass('animate__animated animate__slideInUp')
        jQuery(element).find('h2').addClass("animate__animated animate__fadeInTopLeft animate__slow")
    })
})
