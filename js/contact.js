'use strict'

document.addEventListener('DOMContentLoaded', function () {
    jQuery('.page-general-margin').each(function (index, element) {
        jQuery(element).find('.big-title-section h2').addClass("animate__animated animate__fadeInTopLeft animate__slow")
    })
})
