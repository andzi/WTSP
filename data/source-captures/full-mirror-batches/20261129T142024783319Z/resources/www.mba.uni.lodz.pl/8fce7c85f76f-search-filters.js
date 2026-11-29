// Wykrywa, czy kursor znajduje się nad pseudo-elementem `::after` w polu input o klasie `.search-input`.
// Jeżeli tak, dodaje klasę is--after-hover do elementu input (co pozwala na stylizację).
// Dodatkowo po kliknięciu wysyła formularz.
document.addEventListener("DOMContentLoaded", function () {
  const input = document.querySelector(".search-input");
  if (!input) return;

  input.addEventListener("mousemove", function (e) {
    const rect = input.getBoundingClientRect();

    const afterStyle = window.getComputedStyle(input, '::after');

    const afterLeft = parseFloat(afterStyle.getPropertyValue('left')) || 0;
    const afterTop = parseFloat(afterStyle.getPropertyValue('top')) || 0;
    const afterWidth = parseFloat(afterStyle.getPropertyValue('width')) || 0;
    const afterHeight = parseFloat(afterStyle.getPropertyValue('height')) || 0;

    const afterRect = {
      left: rect.left + afterLeft,
      top: rect.top + afterTop,
      right: rect.left + afterLeft + afterWidth,
      bottom: rect.top + afterTop + afterHeight,
    };

    const x = e.clientX, y = e.clientY;
    const afterHoverEvent = x >= afterRect.left && x <= afterRect.right && y >= afterRect.top && y <= afterRect.bottom;
    input.classList.toggle("is--after-hover", afterHoverEvent);
  });

  input.addEventListener("click", function () {
    if (input.classList.contains("is--after-hover")) {
      input.closest('form')?.requestSubmit();
    }
  });

  var cardToOpen = false;
  $('#searchUnit').on('keyup', function (e) {
    var phase = $(this).val().toLowerCase();
    cardToOpen = false;
//        $('.card button.btn-link[aria-expanded="true"]').click();
    if (phase.length > 2) {
      $('.ac-card').each(function (index, card) {
        var card = $(card);
        if (findPhase(phase, card.find('ul.tree'))) {
          card.show();
          $('.ac-body').attr('style',"max-height: 1000px");
          var elements = document.getElementsByClassName("ac-card");
          for (const element of elements) {
            element.className = 'item ac-card open';
          }
          if (!cardToOpen)
            cardToOpen = card;
        } else {
          card.hide();
        }
      });
    } else {
      $('.ac-card').show().find('button.btn-link[aria-expanded="true"]').click();
      $('ul.tree li').show().filter('.opened').children('button').click();
    }
    setTimeout(function () {
      if (cardToOpen)
        cardToOpen.find('button.btn-link[aria-expanded="false"]').click();
    }, 500);
  });

  function findPhase(phase, ul) {
    var finded = false;
    var lilist = ul.children('li').toArray();
    for (var index in lilist) {
      var li = $(lilist[index]);
      if (li.hasClass('has-child')) {
        if (findPhase(phase, li.children('ul'))) {
          finded = true;
          li.show();
          if (!li.hasClass('opened'))
            li.children('button').click();
        } else {
          if (li.hasClass('opened'))
            li.children('button').click();
          if (li.children('a').text().toLowerCase().search(phase) == -1)
            li.hide();
          else {
            finded = true;
            li.show();
          }
        }
      } else {
        if (li.children('a').text().toLowerCase().search(phase) == -1)
          li.hide();
        else {
          finded = true;
          li.show();
        }
      }
    }
    return finded;
  }
});
