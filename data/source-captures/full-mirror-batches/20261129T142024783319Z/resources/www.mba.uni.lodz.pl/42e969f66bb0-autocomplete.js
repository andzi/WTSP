$(function () {

  $('#header-search').on('keyup', function () {
    var input = $(this);
    var lang = input.attr('data-ajax-lang') ? '&L=' + input.attr('data-ajax-lang') : '';

    if (input.val().length >= 3) {
      var data = 'q=' + input.val();
      setTimeout(function () {
        if (data == 'q=' + input.val()) {
          $.ajax({
            url: "/?type=180220" + lang,
            dataType: "html",
            data: data,
            beforeSend: function (html) {
              $('#header-search').addClass('spinner-show');
            },
            success: function (html) {
              $('#header-search').removeClass('spinner-show');
              $('.megamenuSearch__results').remove();
              $('.megamenuSearch__searched').css("display", "flex");
              if (input.val().length >= 3) {
                input.parents('.megamenuSearch__field').after(html);
                $('.megamenuSearch__searched').css("display", "none");
              }
            }
          });
        }
      }, 600);
    } else {
      $('.megamenuSearch__results').remove();
      $('.megamenuSearch__searched').css("display", "flex");
    }

  });

  $('.megamenuSearch__content').on('click', '.megamenuSearch-results-show-all__link', function (e) {
    e.preventDefault();
    $('form[name="form_kesearch_searchfield"]').submit();
  })

  document.getElementById('search').addEventListener('click', function () {
    document.getElementById('megamenuSearch').classList.toggle('active');
  });
});
