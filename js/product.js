'use strict'

// Can also be used with $(document).ready()

document.addEventListener('DOMContentLoaded', function () {
    jQuery('.container').each(function (index, element) {
        jQuery(element).find('.big-title-section h2').addClass("animate__animated animate__fadeInTopLeft animate__slow")

        //jQuery(element).find('.gallery-color-1 a img').addClass("animate__animated animate__fadeInUp animate__slow")
    })

    jQuery('.products-animations').each(function (index, element) {
        jQuery(element).addClass("animate__animated animate__fadeInLeft animate__slow")
    })
    jQuery('.pre-melds-item-container img').addClass("animate__animated animate__fadeInLeft animate__slow")
})
