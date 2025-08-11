'use strict'

document.addEventListener('DOMContentLoaded', function () {
    jQuery('.page-general-margin').each(function (index, element) {
        jQuery(element).find('.dna-services-text p').addClass('animate__animated animate__slideInUp')
        jQuery(element).find('.dna-services-main-container h2').addClass("animate__animated animate__fadeInTopLeft animate__slow")
    })
})
