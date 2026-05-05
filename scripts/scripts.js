$(document).ready(function () {

  // Open modal
  $(".open-modal").click(function (e) {
    e.preventDefault();
    let modalID = $(this).data("modal");
    $("#" + modalID).fadeIn();
  });

  // Close modal (X button)
  $(".close-btn").click(function (e) {
    e.preventDefault();
    $(this).closest(".modal").fadeOut();
  });

  // Close when clicking outside content
  $(".modal").click(function (e) {
    if ($(e.target).is(".modal")) {
      $(this).fadeOut();
    }
  });

});

$(function () {
  //Add click event listener for header
  $('.accordion-header').click(function () {
    if ($(this).next('.accordion-content').is(':visible')) {
      //if content is visible, slide up
      $(this).next('.accordion-content').slideUp();
    } else {
      //slide up all other content
      $('.accordion-content').slideUp();
      //slide down clicked content
      $(this).next('.accordion-content').slideDown();
    }

  })
});

$(function () {
  $(window).scroll(function () {
    // If user scrolls down more than 300px, fade in button
    if ($(this).scrollTop() > 200) {
      $('#backToTopBtn').fadeIn();
    } else {
      $('#backToTopBtn').fadeOut();
    }
  });
});
