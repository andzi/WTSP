/******/ (function() { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./Resources/Private/Fusion/Main.js":
/*!******************************************!*\
  !*** ./Resources/Private/Fusion/Main.js ***!
  \******************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _JavaScript__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../JavaScript */ "./Resources/Private/JavaScript/index.js");


/***/ }),

/***/ "./Resources/Private/JavaScript/components/accordion.js":
/*!**************************************************************!*\
  !*** ./Resources/Private/JavaScript/components/accordion.js ***!
  \**************************************************************/
/***/ (function() {

// Accordion
// ------------------
const accordion = document.getElementsByClassName('accordion-toggle');
let i;

for (i = 0; i < accordion.length; i++) {
  accordion[i].addEventListener('click', function () {
    this.classList.toggle('active');
    let content = this.parentElement.nextElementSibling;

    if (content.style.maxHeight) {
      content.style.maxHeight = null;
    } else {
      content.style.maxHeight = content.scrollHeight + 'px';
    }
  });
}

/***/ }),

/***/ "./Resources/Private/JavaScript/components/carousel.js":
/*!*************************************************************!*\
  !*** ./Resources/Private/JavaScript/components/carousel.js ***!
  \*************************************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var swiper__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! swiper */ "./node_modules/swiper/swiper.mjs");
/* harmony import */ var swiper_modules__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! swiper/modules */ "./node_modules/swiper/modules/index.mjs");



(function () {
  const body = document.body;
  const swiperContainer = document.querySelectorAll(".swiper");
  const inNeosBackend = window.name === 'neos-content-main';

  function init(element) {
    // Swiper elements
    const el = element.querySelector('.swiper-container');
    let slidesPerView = 1; // Default value

    let pagination = ".swiper-pagination";
    let spaceBetween = 0;
    let centeredSlides = false;
    let modules = [swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Navigation, swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Pagination, swiper_modules__WEBPACK_IMPORTED_MODULE_1__.EffectFade, swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Autoplay];
    let loop = false;
    let breakopints = false;
    let effect = 'fade';
    let autoplay = false;

    if (element.classList.contains('text-with-image')) {
      pagination = false;
      slidesPerView = 1;
    } else if (element.classList.contains('advertisement')) {
      slidesPerView = 1;
      modules = [swiper_modules__WEBPACK_IMPORTED_MODULE_1__.EffectFade, swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Autoplay];
      pagination = false;
      effect = 'fade';
      autoplay = {
        delay: 5000,
        disableOnInteraction: false
      };
    } else if (element.classList.contains('image')) {
      pagination = false;
      slidesPerView = 1;
    } else if (element.classList.contains('gallery')) {
      // slidesPerView = 4;
      pagination = '.swiper-pagination';
      spaceBetween = 16;
      loop = false;
      effect = false;
      breakopints = {
        640: {
          slidesPerView: 1
        },
        768: {
          slidesPerView: 2
        },
        1024: {
          slidesPerView: 4
        }
      };
    } else {
      slidesPerView = 4.1;
      modules = [swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Navigation, swiper_modules__WEBPACK_IMPORTED_MODULE_1__.Pagination];
      centeredSlides = true;
      spaceBetween = 16;
      loop = true;
      breakopints = {
        640: {
          slidesPerView: 1,
          spaceBetween: 20
        },
        768: {
          slidesPerView: 2
        },
        1024: {
          slidesPerView: slidesPerView
        }
      };
    }

    const swiper = new swiper__WEBPACK_IMPORTED_MODULE_0__["default"](el, {
      modules: modules,
      slidesPerView: slidesPerView,
      autoHeight: true,
      centeredSlides: centeredSlides,
      effect: effect,
      fadeEffect: {
        crossFade: true
      },
      autoplay: autoplay,
      spaceBetween: spaceBetween,
      allowTouchMove: false,
      loop: loop,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev"
      },
      pagination: {
        el: pagination,
        clickable: true
      },
      breakpoints: breakopints
    }); // If in the Neos backend, set up mutation observers and event listeners

    if (inNeosBackend) {
      // Observe changes in the swiper wrapper (child slides)
      const observeTarget = element.querySelector('.swiper-wrapper');
      const observer = new MutationObserver(mutations => {
        mutations.forEach(mutation => {
          const addedNode = mutation.addedNodes[0];
          const removedNode = mutation.removedNodes[0];

          if (addedNode || removedNode) {
            console.log('Refreshing instance');
            swiper.update(); // Update Swiper to recognize changes
          }

          if (addedNode) {
            swiper.slideTo([...observeTarget.children].indexOf(addedNode));
          }
        });
      });
      observer.observe(observeTarget, {
        childList: true
      }); // Go to the slide if it gets selected in the node tree

      document.addEventListener('Neos.NodeSelected', event => {
        const selectedElement = event.detail.element;

        if (selectedElement.classList.contains('swiper-slide')) {
          swiper.slideTo([...observeTarget.children].indexOf(selectedElement));
        }
      });
    }
  } // Initialize Swiper for each swiper container found


  if (swiperContainer.length) {
    swiperContainer.forEach(function (Slider) {
      init(Slider);
    });
  } // If in the Neos backend, reinitialize Swiper when a new node is created


  if (body.classList.contains('neos-backend') && typeof document.addEventListener === 'function') {
    document.addEventListener('Neos.NodeCreated', function (event) {
      if (swiperContainer.length) {
        swiperContainer.forEach(function (Slider) {
          init(Slider);
        });
      }
    }, false);
  }
})();

/***/ }),

/***/ "./Resources/Private/JavaScript/components/event-layout-switch.js":
/*!************************************************************************!*\
  !*** ./Resources/Private/JavaScript/components/event-layout-switch.js ***!
  \************************************************************************/
/***/ (function() {

/**
 * Events Overview Layout Switch
 */
document.addEventListener('DOMContentLoaded', () => {
  // Check if the body has the specific ID
  if (document.body.id === 'eventsOverviewPage') {
    window.switchLayout = function (type) {
      const currentUrl = new URL(window.location.href);
      currentUrl.searchParams.set('layoutType', type); // Update query parameter

      window.history.pushState({}, '', currentUrl); // Update the URL without reloading
      // Trigger a page refresh

      window.location.reload();
    }; // Retrieve the current layout type from the URL query parameter


    const currentUrl = new URL(window.location.href);
    const layoutType = currentUrl.searchParams.get('layoutType') || 'horizontal'; // Default to 'horizontal'
    // Add the layout type as a class to the body

    document.body.classList.remove('layout-horizontal', 'layout-vertical'); // Remove old layout classes

    document.body.classList.add(`layout-${layoutType}`); // Add the new layout class
    // Set the active state for the correct button

    document.querySelectorAll('button[data-layout]').forEach(button => {
      if (button.getAttribute('data-layout') === layoutType) {
        button.classList.add('active');
      } else {
        button.classList.remove('active');
      } // Add click event listeners to update the layout


      button.addEventListener('click', event => {
        // Update layout
        switchLayout(event.target.getAttribute('data-layout')); // Update button states

        document.querySelectorAll('button[data-layout]').forEach(btn => {
          btn.classList.remove('active');
        });
        event.target.classList.add('active');
      });
    });
  }
});

/***/ }),

/***/ "./Resources/Private/JavaScript/components/fetching-board-members.js":
/*!***************************************************************************!*\
  !*** ./Resources/Private/JavaScript/components/fetching-board-members.js ***!
  \***************************************************************************/
/***/ (function() {

/**
* Fetching Board Members
*
* Function to fetch data from the API and display it.
*/
// Initialize fetching of board members
function initializeBoardMembersFetching() {
  const boardMembersElement = document.getElementById('boardMembers');
  const boardMemberListElement = document.getElementById('boardCards');
  const loadingElement = document.getElementById('loading');
  const dataUrlElement = document.getElementById('dataUrl');
  let baseApiUrl = '';

  if (dataUrlElement) {
    baseApiUrl = dataUrlElement.getAttribute('data-api');
  }

  if (!baseApiUrl) {
    // console.log('Base API URL not found.');
    return;
  }

  if (boardMembersElement && boardMemberListElement && loadingElement) {
    const departmentId = boardMembersElement.getAttribute('data-id');
    const apiUrl = `${baseApiUrl}/departments/kels/${departmentId}`;
    fetchBoardMembers(apiUrl, baseApiUrl, boardMemberListElement, loadingElement);
  }
} // Fetch board members from the API


async function fetchBoardMembers(apiUrl, baseApiUrl, boardMemberListElement, loadingElement) {
  try {
    toggleLoading(true, loadingElement, boardMemberListElement);
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error('Network response was not ok ' + response.statusText);
    }

    const data = await response.json();
    updateBoardList(data.boardMembers, data.name, baseApiUrl, boardMemberListElement);
  } catch (error) {
    console.error('There has been a problem with your fetch operation:', error);
    showError('There was an error fetching the board member data. Please try again later.', boardMemberListElement);
  } finally {
    toggleLoading(false, loadingElement, boardMemberListElement);
  }
} // Fetch the avatar media object without a token


async function getAvatar(userAvatar, baseApiUrl) {
  if (!userAvatar || userAvatar.trim().length === 0) {
    return null;
  }

  try {
    const avatarUuid = userAvatar.replace('/api/media_objects/', '');
    const apiUrl = `${baseApiUrl}/media_objects/${avatarUuid}`;
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error('Failed to fetch avatar media object');
    }

    const avatarMedia = await response.json();
    return avatarMedia;
  } catch (error) {
    return null; // Return null silently on error
  }
} // Fetch the image URL for the avatar blob without token usage


async function getImageUrl(mediaObject, baseApiUrl) {
  if (!mediaObject || !mediaObject.contentUrl && !mediaObject.thumbnailUrl) {
    return null;
  } // Ensure only one `/api/` in the final URL


  const url = mediaObject.contentUrl || mediaObject.thumbnailUrl; // Remove the extra /api if it already exists in the URL

  const fullUrl = `${baseApiUrl.replace(/\/api\/?$/, '')}${url}`;
  const response = await fetch(fullUrl);

  if (!response.ok) {
    throw new Error('Failed to fetch image');
  }

  const imageBlob = await response.blob();
  return URL.createObjectURL(imageBlob); // Create an object URL from the blob
} // Generates the profile URL for a given user.


function getProfileUrl(uuid) {
  const baseUrl = 'https://communities.kivi.nl';

  if (!uuid) {
    // Redirect to the general login page if no UUID is provided
    return `${baseUrl}/login`;
  }

  return `${baseUrl}/login?redirect=${baseUrl}/members/${uuid}`;
} // Update the board list in the DOM


async function updateBoardList(boardMembers, departmentName, baseApiUrl, boardMemberListElement) {
  if (!boardMembers || !Array.isArray(boardMembers)) {
    showError('Invalid data format.', boardMemberListElement);
    return;
  } // Sort board members by last name (A to Z), case insensitive


  boardMembers.sort((a, b) => {
    return a.user.personalia.lastName.localeCompare(b.user.personalia.lastName, undefined, {
      sensitivity: 'base'
    });
  });
  boardMemberListElement.innerHTML = '';
  let htmlContent = '';

  for (const boardMember of boardMembers) {
    const {
      user,
      type,
      typeDescription
    } = boardMember;
    const {
      personalia,
      avatar,
      uuid
    } = user;
    const {
      fullName
    } = personalia;
    const role = typeDescription || type;
    const profileUrl = getProfileUrl(uuid);
    let avatarUrl = null;

    if (avatar) {
      const avatarMedia = await getAvatar(avatar, baseApiUrl);

      if (avatarMedia) {
        const imageUrl = await getImageUrl(avatarMedia, baseApiUrl);

        if (imageUrl) {
          avatarUrl = imageUrl;
        }
      }
    }

    htmlContent += createBoardMemberCardHtml(fullName, role, avatarUrl, uuid, profileUrl);
  }

  boardMemberListElement.innerHTML = htmlContent;
} // Create HTML for a single board member card


function createBoardMemberCardHtml(fullName, type, avatarUrl, uuid, profileUrl) {
  return `
        <div class="card card--team-member">
            <a href="${profileUrl}" target="_blank" rel="noopener noreferrer" title="Profiel bekijken van ${fullName}">
                <div class="card-inner">
                    <div class="card-cap">
                        ${avatarUrl ? `<figure><img src="${avatarUrl}" alt="${fullName}" /></figure>` : '<div class="board-placeholder"></div>'}
                    </div>
                    <div class="card-body">
                        <div class="card-content">
                            <span class="subtitle">${type}</span>
                            <h3>${fullName}</h3>
                        </div>
                    </div>
                </div>
            </a>
        </div>
    `;
} // Toggle loading state


function toggleLoading(isLoading, loadingElement, boardMemberListElement) {
  loadingElement.style.display = isLoading ? 'block' : 'none';
  boardMemberListElement.style.display = isLoading ? 'none' : 'flex';
} // Display error message


function showError(message, boardMemberListElement) {
  boardMemberListElement.innerHTML = `<div class="error">${message}</div>`;
} // Example usage: Fetch board members when the DOM is ready


document.addEventListener('DOMContentLoaded', () => {
  initializeBoardMembersFetching();
});

/***/ }),

/***/ "./Resources/Private/JavaScript/components/fslightbox.js":
/*!***************************************************************!*\
  !*** ./Resources/Private/JavaScript/components/fslightbox.js ***!
  \***************************************************************/
/***/ (function(module) {

!function (e, t) {
  if (true) module.exports = t();else { var o, n; }
}(window, function () {
  return function (e) {
    var t = {};

    function n(o) {
      if (t[o]) return t[o].exports;
      var i = t[o] = {
        i: o,
        l: !1,
        exports: {}
      };
      return e[o].call(i.exports, i, i.exports, n), i.l = !0, i.exports;
    }

    return n.m = e, n.c = t, n.d = function (e, t, o) {
      n.o(e, t) || Object.defineProperty(e, t, {
        enumerable: !0,
        get: o
      });
    }, n.r = function (e) {
      "undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
      }), Object.defineProperty(e, "__esModule", {
        value: !0
      });
    }, n.t = function (e, t) {
      if (1 & t && (e = n(e)), 8 & t) return e;
      if (4 & t && "object" == typeof e && e && e.__esModule) return e;
      var o = Object.create(null);
      if (n.r(o), Object.defineProperty(o, "default", {
        enumerable: !0,
        value: e
      }), 2 & t && "string" != typeof e) for (var i in e) n.d(o, i, function (t) {
        return e[t];
      }.bind(null, i));
      return o;
    }, n.n = function (e) {
      var t = e && e.__esModule ? function () {
        return e.default;
      } : function () {
        return e;
      };
      return n.d(t, "a", t), t;
    }, n.o = function (e, t) {
      return Object.prototype.hasOwnProperty.call(e, t);
    }, n.p = "", n(n.s = 0);
  }([function (e, t, n) {
    "use strict";

    n.r(t);
    var o,
        i = "fslightbox-",
        r = "".concat(i, "styles"),
        s = "".concat(i, "cursor-grabbing"),
        a = "".concat(i, "full-dimension"),
        c = "".concat(i, "flex-centered"),
        l = "".concat(i, "open"),
        u = "".concat(i, "transform-transition"),
        d = "".concat(i, "absoluted"),
        f = "".concat(i, "slide-btn"),
        p = "".concat(f, "-container"),
        h = "".concat(i, "fade-in"),
        m = "".concat(i, "fade-out"),
        g = h + "-strong",
        v = m + "-strong",
        b = "".concat(i, "opacity-"),
        x = "".concat(b, "1"),
        y = "".concat(i, "source");

    function w(e) {
      return (w = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (e) {
        return typeof e;
      } : function (e) {
        return e && "function" == typeof Symbol && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
      })(e);
    }

    function S(e) {
      var t = e.stageIndexes,
          n = e.core.stageManager,
          o = e.props.sources.length - 1;
      n.getPreviousSlideIndex = function () {
        return 0 === t.current ? o : t.current - 1;
      }, n.getNextSlideIndex = function () {
        return t.current === o ? 0 : t.current + 1;
      }, n.updateStageIndexes = 0 === o ? function () {} : 1 === o ? function () {
        0 === t.current ? (t.next = 1, delete t.previous) : (t.previous = 0, delete t.next);
      } : function () {
        t.previous = n.getPreviousSlideIndex(), t.next = n.getNextSlideIndex();
      }, n.i = o <= 2 ? function () {
        return !0;
      } : function (e) {
        var n = t.current;
        if (0 === n && e === o || n === o && 0 === e) return !0;
        var i = n - e;
        return -1 === i || 0 === i || 1 === i;
      };
    }

    "object" === ("undefined" == typeof document ? "undefined" : w(document)) && ((o = document.createElement("style")).className = r, o.appendChild(document.createTextNode(".fslightbox-absoluted{position:absolute;top:0;left:0}.fslightbox-fade-in{animation:fslightbox-fade-in .3s cubic-bezier(0,0,.7,1)}.fslightbox-fade-out{animation:fslightbox-fade-out .3s ease}.fslightbox-fade-in-strong{animation:fslightbox-fade-in-strong .3s cubic-bezier(0,0,.7,1)}.fslightbox-fade-out-strong{animation:fslightbox-fade-out-strong .3s ease}@keyframes fslightbox-fade-in{from{opacity:.65}to{opacity:1}}@keyframes fslightbox-fade-out{from{opacity:.35}to{opacity:0}}@keyframes fslightbox-fade-in-strong{from{opacity:.3}to{opacity:1}}@keyframes fslightbox-fade-out-strong{from{opacity:1}to{opacity:0}}.fslightbox-cursor-grabbing{cursor:grabbing}.fslightbox-full-dimension{width:100%;height:100%}.fslightbox-open{overflow:hidden;height:100%}.fslightbox-flex-centered{display:flex;justify-content:center;align-items:center}.fslightbox-opacity-0{opacity:0!important}.fslightbox-opacity-1{opacity:1!important}.fslightbox-scrollbarfix{padding-right:17px}.fslightbox-transform-transition{transition:transform .3s}.fslightbox-container{font-family:Arial,sans-serif;position:fixed;top:0;left:0;background:linear-gradient(rgba(30,30,30,.9),#000 1810%);touch-action:pinch-zoom;z-index:1000000000;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.fslightbox-container *{box-sizing:border-box}.fslightbox-svg-path{transition:fill .15s ease;fill:#ddd}.fslightbox-nav{height:45px;width:100%;position:absolute;top:0;left:0}.fslightbox-slide-number-container{display:flex;justify-content:center;align-items:center;position:relative;height:100%;font-size:15px;color:#d7d7d7;z-index:0;max-width:55px;text-align:left}.fslightbox-slide-number-container .fslightbox-flex-centered{height:100%}.fslightbox-slash{display:block;margin:0 5px;width:1px;height:12px;transform:rotate(15deg);background:#fff}.fslightbox-toolbar{position:absolute;z-index:3;right:0;top:0;height:100%;display:flex;background:rgba(35,35,35,.65)}.fslightbox-toolbar-button{height:100%;width:45px;cursor:pointer}.fslightbox-toolbar-button:hover .fslightbox-svg-path{fill:#fff}.fslightbox-slide-btn-container{display:flex;align-items:center;padding:12px 12px 12px 6px;position:absolute;top:50%;cursor:pointer;z-index:3;transform:translateY(-50%)}@media (min-width:476px){.fslightbox-slide-btn-container{padding:22px 22px 22px 6px}}@media (min-width:768px){.fslightbox-slide-btn-container{padding:30px 30px 30px 6px}}.fslightbox-slide-btn-container:hover .fslightbox-svg-path{fill:#f1f1f1}.fslightbox-slide-btn{padding:9px;font-size:26px;background:rgba(35,35,35,.65)}@media (min-width:768px){.fslightbox-slide-btn{padding:10px}}@media (min-width:1600px){.fslightbox-slide-btn{padding:11px}}.fslightbox-slide-btn-container-previous{left:0}@media (max-width:475.99px){.fslightbox-slide-btn-container-previous{padding-left:3px}}.fslightbox-slide-btn-container-next{right:0;padding-left:12px;padding-right:3px}@media (min-width:476px){.fslightbox-slide-btn-container-next{padding-left:22px}}@media (min-width:768px){.fslightbox-slide-btn-container-next{padding-left:30px}}@media (min-width:476px){.fslightbox-slide-btn-container-next{padding-right:6px}}.fslightbox-down-event-detector{position:absolute;z-index:1}.fslightbox-slide-swiping-hoverer{z-index:4}.fslightbox-invalid-file-wrapper{font-size:22px;color:#eaebeb;margin:auto}.fslightbox-video{object-fit:cover}.fslightbox-youtube-iframe{border:0}.fslightboxl{display:block;margin:auto;position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:67px;height:67px}.fslightboxl div{box-sizing:border-box;display:block;position:absolute;width:54px;height:54px;margin:6px;border:5px solid;border-color:#999 transparent transparent transparent;border-radius:50%;animation:fslightboxl 1.2s cubic-bezier(.5,0,.5,1) infinite}.fslightboxl div:nth-child(1){animation-delay:-.45s}.fslightboxl div:nth-child(2){animation-delay:-.3s}.fslightboxl div:nth-child(3){animation-delay:-.15s}@keyframes fslightboxl{0%{transform:rotate(0)}100%{transform:rotate(360deg)}}.fslightbox-source{position:relative;z-index:2;opacity:0}")), document.head.appendChild(o));

    function L(e) {
      var t,
          n = e.props,
          o = 0,
          i = {};
      this.getSourceTypeFromLocalStorageByUrl = function (e) {
        return t[e] ? t[e] : r(e);
      }, this.handleReceivedSourceTypeForUrl = function (e, n) {
        if (!1 === i[n] && (o--, "invalid" !== e ? i[n] = e : delete i[n], 0 === o)) {
          !function (e, t) {
            for (var n in t) e[n] = t[n];
          }(t, i);

          try {
            localStorage.setItem("fslightbox-types", JSON.stringify(t));
          } catch (e) {}
        }
      };

      var r = function (e) {
        o++, i[e] = !1;
      };

      if (n.disableLocalStorage) this.getSourceTypeFromLocalStorageByUrl = function () {}, this.handleReceivedSourceTypeForUrl = function () {};else {
        try {
          t = JSON.parse(localStorage.getItem("fslightbox-types"));
        } catch (e) {}

        t || (t = {}, this.getSourceTypeFromLocalStorageByUrl = r);
      }
    }

    function A(e, t, n, o) {
      var i = e.data,
          r = e.elements.sources,
          s = n / o,
          a = 0;

      this.adjustSize = function () {
        if ((a = i.maxSourceWidth / s) < i.maxSourceHeight) return n < i.maxSourceWidth && (a = o), c();
        a = o > i.maxSourceHeight ? i.maxSourceHeight : o, c();
      };

      var c = function () {
        r[t].style.width = a * s + "px", r[t].style.height = a + "px";
      };
    }

    function C(e, t) {
      var n = this,
          o = e.collections.sourceSizers,
          i = e.elements,
          r = i.sourceAnimationWrappers,
          s = i.sources,
          a = e.isl,
          c = e.resolve;

      function l(e, n) {
        o[t] = c(A, [t, e, n]), o[t].adjustSize();
      }

      this.runActions = function (e, o) {
        a[t] = !0, s[t].classList.add(x), r[t].classList.add(g), r[t].removeChild(r[t].firstChild), l(e, o), n.runActions = l;
      };
    }

    function E(e, t) {
      var n,
          o = this,
          i = e.elements.sources,
          r = e.props,
          s = (0, e.resolve)(C, [t]);
      this.handleImageLoad = function (e) {
        var t = e.target,
            n = t.naturalWidth,
            o = t.naturalHeight;
        s.runActions(n, o);
      }, this.handleVideoLoad = function (e) {
        var t = e.target,
            o = t.videoWidth,
            i = t.videoHeight;
        n = !0, s.runActions(o, i);
      }, this.handleNotMetaDatedVideoLoad = function () {
        n || o.handleYoutubeLoad();
      }, this.handleYoutubeLoad = function () {
        var e = 1920,
            t = 1080;
        r.maxYoutubeDimensions && (e = r.maxYoutubeDimensions.width, t = r.maxYoutubeDimensions.height), s.runActions(e, t);
      }, this.handleCustomLoad = function () {
        var e = i[t],
            n = e.offsetWidth,
            r = e.offsetHeight;
        n && r ? s.runActions(n, r) : setTimeout(o.handleCustomLoad);
      };
    }

    function F(e, t, n) {
      var o = e.elements.sources,
          i = e.props.customClasses,
          r = i[t] ? i[t] : "";
      o[t].className = n + " " + r;
    }

    function I(e, t) {
      var n = e.elements.sources,
          o = e.props.customAttributes;

      for (var i in o[t]) n[t].setAttribute(i, o[t][i]);
    }

    function T(e, t) {
      var n = e.collections.sourceLoadHandlers,
          o = e.elements,
          i = o.sources,
          r = o.sourceAnimationWrappers,
          s = e.props.sources;
      i[t] = document.createElement("img"), F(e, t, y), i[t].src = s[t], i[t].onload = n[t].handleImageLoad, I(e, t), r[t].appendChild(i[t]);
    }

    function N(e, t) {
      var n = e.collections.sourceLoadHandlers,
          o = e.elements,
          i = o.sources,
          r = o.sourceAnimationWrappers,
          s = e.props,
          a = s.sources,
          c = s.videosPosters;
      i[t] = document.createElement("video"), F(e, t, y), i[t].src = a[t], i[t].onloadedmetadata = function (e) {
        n[t].handleVideoLoad(e);
      }, i[t].controls = !0, I(e, t), c[t] && (i[t].poster = c[t]);
      var l = document.createElement("source");
      l.src = a[t], i[t].appendChild(l), setTimeout(n[t].handleNotMetaDatedVideoLoad, 3e3), r[t].appendChild(i[t]);
    }

    function z(e, t) {
      var n = e.collections.sourceLoadHandlers,
          o = e.elements,
          r = o.sources,
          s = o.sourceAnimationWrappers,
          a = e.props.sources;
      r[t] = document.createElement("iframe"), F(e, t, "".concat(y, " ").concat(i, "youtube-iframe"));
      var c = a[t],
          l = c.split("?")[1];
      r[t].src = "https://www.youtube.com/embed/".concat(c.match(/^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/)[2], "?").concat(l || ""), r[t].allowFullscreen = !0, I(e, t), s[t].appendChild(r[t]), n[t].handleYoutubeLoad();
    }

    function P(e, t) {
      var n = e.collections.sourceLoadHandlers,
          o = e.elements,
          i = o.sources,
          r = o.sourceAnimationWrappers,
          s = e.props.sources;
      i[t] = s[t], F(e, t, "".concat(i[t].className, " ").concat(y)), r[t].appendChild(i[t]), n[t].handleCustomLoad();
    }

    function k(e, t) {
      var n = e.elements,
          o = n.sources,
          r = n.sourceAnimationWrappers;
      e.props.sources;
      o[t] = document.createElement("div"), o[t].className = "".concat(i, "invalid-file-wrapper ").concat(c), o[t].innerHTML = "Invalid source", r[t].classList.add(g), r[t].removeChild(r[t].firstChild), r[t].appendChild(o[t]);
    }

    function H(e) {
      var t = e.collections,
          n = t.sourceLoadHandlers,
          o = t.sourcesRenderFunctions,
          i = e.core.sourceDisplayFacade,
          r = e.resolve;

      this.runActionsForSourceTypeAndIndex = function (t, s) {
        var a;

        switch ("invalid" !== t && (n[s] = r(E, [s])), t) {
          case "image":
            a = T;
            break;

          case "video":
            a = N;
            break;

          case "youtube":
            a = z;
            break;

          case "custom":
            a = P;
            break;

          default:
            a = k;
        }

        o[s] = function () {
          return a(e, s);
        }, i.displaySourcesWhichShouldBeDisplayed();
      };
    }

    function W() {
      var e,
          t,
          n,
          o = {
        isUrlYoutubeOne: function (e) {
          var t = document.createElement("a");
          return t.href = e, "www.youtube.com" === t.hostname || "youtu.be" === t.hostname;
        },
        getTypeFromResponseContentType: function (e) {
          return e.slice(0, e.indexOf("/"));
        }
      };

      function i() {
        if (4 !== n.readyState) {
          if (2 === n.readyState) {
            var e;

            switch (o.getTypeFromResponseContentType(n.getResponseHeader("content-type"))) {
              case "image":
                e = "image";
                break;

              case "video":
                e = "video";
                break;

              default:
                e = "invalid";
            }

            n.onreadystatechange = null, n.abort(), t(e);
          }
        } else t("invalid");
      }

      this.setUrlToCheck = function (t) {
        e = t;
      }, this.getSourceType = function (r) {
        if (o.isUrlYoutubeOne(e)) return r("youtube");
        t = r, (n = new XMLHttpRequest()).onreadystatechange = i, n.open("GET", e, !0), n.send();
      };
    }

    function R(e, t, n) {
      var o = e.props,
          i = o.types,
          r = o.type,
          s = o.sources,
          a = e.resolve;
      this.getTypeSetByClientForIndex = function (e) {
        var t;
        return i && i[e] ? t = i[e] : r && (t = r), t;
      }, this.retrieveTypeWithXhrForIndex = function (e) {
        var o = a(W);
        o.setUrlToCheck(s[e]), o.getSourceType(function (o) {
          t.handleReceivedSourceTypeForUrl(o, s[e]), n.runActionsForSourceTypeAndIndex(o, e);
        });
      };
    }

    function D(e, t) {
      var n = e.core.stageManager,
          o = e.elements,
          i = o.smw,
          r = o.sourceWrappersContainer,
          s = e.props,
          l = 0,
          f = document.createElement("div");

      function p(e) {
        f.style.transform = "translateX(".concat(e + l, "px)"), l = 0;
      }

      function h() {
        return (1 + s.slideDistance) * innerWidth;
      }

      f.className = "".concat(d, " ").concat(a, " ").concat(c), f.s = function () {
        f.style.display = "flex";
      }, f.h = function () {
        f.style.display = "none";
      }, f.a = function () {
        f.classList.add(u);
      }, f.d = function () {
        f.classList.remove(u);
      }, f.n = function () {
        f.style.removeProperty("transform");
      }, f.v = function (e) {
        return l = e, f;
      }, f.ne = function () {
        p(-h());
      }, f.z = function () {
        p(0);
      }, f.p = function () {
        p(h());
      }, n.i(t) || f.h(), i[t] = f, r.appendChild(f), function (e, t) {
        var n = e.elements,
            o = n.smw,
            i = n.sourceAnimationWrappers,
            r = document.createElement("div"),
            s = document.createElement("div");
        s.className = "fslightboxl";

        for (var a = 0; a < 3; a++) {
          var c = document.createElement("div");
          s.appendChild(c);
        }

        r.appendChild(s), o[t].appendChild(r), i[t] = r;
      }(e, t);
    }

    function O(e, t, n, o) {
      var r = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      r.setAttributeNS(null, "width", t), r.setAttributeNS(null, "height", t), r.setAttributeNS(null, "viewBox", n);
      var s = document.createElementNS("http://www.w3.org/2000/svg", "path");
      return s.setAttributeNS(null, "class", "".concat(i, "svg-path")), s.setAttributeNS(null, "d", o), r.appendChild(s), e.appendChild(r), r;
    }

    function M(e, t) {
      var n = document.createElement("div");
      return n.className = "".concat(i, "toolbar-button ").concat(c), n.title = t, e.appendChild(n), n;
    }

    function j(e, t) {
      var n = document.createElement("div");
      n.className = "".concat(i, "toolbar"), t.appendChild(n), function (e, t) {
        var n = e.componentsServices,
            o = e.data,
            i = e.fs,
            r = "M4.5 11H3v4h4v-1.5H4.5V11zM3 7h1.5V4.5H7V3H3v4zm10.5 6.5H11V15h4v-4h-1.5v2.5zM11 3v1.5h2.5V7H15V3h-4z",
            s = M(t);
        s.title = "Enter fullscreen";
        var a = O(s, "20px", "0 0 18 18", r);
        n.ofs = function () {
          o.ifs = !0, s.title = "Exit fullscreen", a.setAttributeNS(null, "width", "24px"), a.setAttributeNS(null, "height", "24px"), a.setAttributeNS(null, "viewBox", "0 0 950 1024"), a.firstChild.setAttributeNS(null, "d", "M682 342h128v84h-212v-212h84v128zM598 810v-212h212v84h-128v128h-84zM342 342v-128h84v212h-212v-84h128zM214 682v-84h212v212h-84v-128h-128z");
        }, n.xfs = function () {
          o.ifs = !1, s.title = "Enter fullscreen", a.setAttributeNS(null, "width", "20px"), a.setAttributeNS(null, "height", "20px"), a.setAttributeNS(null, "viewBox", "0 0 18 18"), a.firstChild.setAttributeNS(null, "d", r);
        }, s.onclick = i.t;
      }(e, n), function (e, t) {
        var n = M(t, "Close");
        n.onclick = e.core.lightboxCloser.closeLightbox, O(n, "20px", "0 0 24 24", "M 4.7070312 3.2929688 L 3.2929688 4.7070312 L 10.585938 12 L 3.2929688 19.292969 L 4.7070312 20.707031 L 12 13.414062 L 19.292969 20.707031 L 20.707031 19.292969 L 13.414062 12 L 20.707031 4.7070312 L 19.292969 3.2929688 L 12 10.585938 L 4.7070312 3.2929688 z");
      }(e, n);
    }

    function X(e) {
      var t = e.props.sources,
          n = e.elements.container,
          o = document.createElement("div");
      o.className = "".concat(i, "nav"), n.appendChild(o), j(e, o), t.length > 1 && function (e, t) {
        var n = e.componentsServices,
            o = e.props.sources,
            r = (e.stageIndexes, document.createElement("div"));
        r.className = "".concat(i, "slide-number-container");
        var s = document.createElement("div");
        s.className = c;
        var a = document.createElement("span");

        n.setSlideNumber = function (e) {
          return a.innerHTML = e;
        };

        var l = document.createElement("span");
        l.className = "".concat(i, "slash");
        var u = document.createElement("div");
        u.innerHTML = o.length, r.appendChild(s), s.appendChild(a), s.appendChild(l), s.appendChild(u), t.appendChild(r), setTimeout(function () {
          s.offsetWidth > 55 && (r.style.justifyContent = "flex-start");
        });
      }(e, o);
    }

    function B(e, t, n, o) {
      var i = e.elements.container,
          r = n.charAt(0).toUpperCase() + n.slice(1),
          s = document.createElement("div");
      s.className = "".concat(p, " ").concat(p, "-").concat(n), s.title = "".concat(r, " slide"), s.onclick = t, function (e, t) {
        var n = document.createElement("div");
        n.className = "".concat(f, " ").concat(c), O(n, "20px", "0 0 20 20", t), e.appendChild(n);
      }(s, o), i.appendChild(s);
    }

    function U(e) {
      var t = e.core,
          n = t.lightboxCloser,
          o = t.slideChangeFacade,
          i = e.fs;

      this.listener = function (e) {
        switch (e.key) {
          case "Escape":
            n.closeLightbox();
            break;

          case "ArrowLeft":
            o.changeToPrevious();
            break;

          case "ArrowRight":
            o.changeToNext();
            break;

          case "F11":
            e.preventDefault(), i.t();
        }
      };
    }

    function q(e) {
      var t = e.elements,
          n = e.sourcePointerProps,
          o = e.stageIndexes;

      function i(e, o) {
        t.smw[e].v(n.swipedX)[o]();
      }

      this.runActionsForEvent = function (e) {
        var r, a, c;
        t.container.contains(t.slideSwipingHoverer) || t.container.appendChild(t.slideSwipingHoverer), r = t.container, a = s, (c = r.classList).contains(a) || c.add(a), n.swipedX = e.screenX - n.downScreenX;
        var l = o.previous,
            u = o.next;
        i(o.current, "z"), void 0 !== l && n.swipedX > 0 ? i(l, "ne") : void 0 !== u && n.swipedX < 0 && i(u, "p");
      };
    }

    function V(e) {
      var t = e.props.sources,
          n = e.resolve,
          o = e.sourcePointerProps,
          i = n(q);
      1 === t.length ? this.listener = function () {
        o.swipedX = 1;
      } : this.listener = function (e) {
        o.isPointering && i.runActionsForEvent(e);
      };
    }

    function _(e) {
      var t = e.core.slideIndexChanger,
          n = e.elements.smw,
          o = e.stageIndexes,
          i = e.sws;

      function r(e) {
        var t = n[o.current];
        t.a(), t[e]();
      }

      function s(e, t) {
        void 0 !== e && (n[e].s(), n[e][t]());
      }

      this.runPositiveSwipedXActions = function () {
        var e = o.previous;
        if (void 0 === e) r("z");else {
          r("p");
          var n = o.next;
          t.changeTo(e);
          var a = o.previous;
          i.d(a), i.b(n), r("z"), s(a, "ne");
        }
      }, this.runNegativeSwipedXActions = function () {
        var e = o.next;
        if (void 0 === e) r("z");else {
          r("ne");
          var n = o.previous;
          t.changeTo(e);
          var a = o.next;
          i.d(a), i.b(n), r("z"), s(a, "p");
        }
      };
    }

    function Y(e, t) {
      e.contains(t) && e.removeChild(t);
    }

    function J(e) {
      var t = e.core.lightboxCloser,
          n = e.elements,
          o = e.resolve,
          i = e.sourcePointerProps,
          r = o(_);
      this.runNoSwipeActions = function () {
        Y(n.container, n.slideSwipingHoverer), i.isSourceDownEventTarget || t.closeLightbox(), i.isPointering = !1;
      }, this.runActions = function () {
        i.swipedX > 0 ? r.runPositiveSwipedXActions() : r.runNegativeSwipedXActions(), Y(n.container, n.slideSwipingHoverer), n.container.classList.remove(s), i.isPointering = !1;
      };
    }

    function G(e) {
      var t = e.resolve,
          n = e.sourcePointerProps,
          o = t(J);

      this.listener = function () {
        n.isPointering && (n.swipedX ? o.runActions() : o.runNoSwipeActions());
      };
    }

    function $(e) {
      var t = this,
          n = e.core,
          o = n.eventsDispatcher,
          i = n.globalEventsController,
          r = n.scrollbarRecompensor,
          s = e.data,
          a = e.elements,
          c = e.fs,
          u = e.props,
          d = e.sourcePointerProps;
      this.isLightboxFadingOut = !1, this.runActions = function () {
        t.isLightboxFadingOut = !0, a.container.classList.add(v), i.removeListeners(), u.exitFullscreenOnClose && s.ifs && c.x(), setTimeout(function () {
          t.isLightboxFadingOut = !1, d.isPointering = !1, a.container.classList.remove(v), document.documentElement.classList.remove(l), r.removeRecompense(), document.body.removeChild(a.container), o.dispatch("onClose");
        }, 270);
      };
    }

    function K(e, t) {
      var n = e.classList;
      n.contains(t) && n.remove(t);
    }

    function Q(e) {
      var t, n, o;
      n = (t = e).core.eventsDispatcher, o = t.props, n.dispatch = function (e) {
        o[e] && o[e]();
      }, function (e) {
        var t = e.componentsServices,
            n = e.data,
            o = e.fs,
            i = ["fullscreenchange", "webkitfullscreenchange", "mozfullscreenchange", "MSFullscreenChange"];

        function r(e) {
          for (var t = 0; t < i.length; t++) document[e](i[t], s);
        }

        function s() {
          document.fullscreenElement || document.webkitIsFullScreen || document.mozFullScreen || document.msFullscreenElement ? t.ofs() : t.xfs();
        }

        o.o = function () {
          t.ofs();
          var e = document.documentElement;
          e.requestFullscreen ? e.requestFullscreen() : e.mozRequestFullScreen ? e.mozRequestFullScreen() : e.webkitRequestFullscreen ? e.webkitRequestFullscreen() : e.msRequestFullscreen && e.msRequestFullscreen();
        }, o.x = function () {
          t.xfs(), document.exitFullscreen ? document.exitFullscreen() : document.mozCancelFullScreen ? document.mozCancelFullScreen() : document.webkitExitFullscreen ? document.webkitExitFullscreen() : document.msExitFullscreen && document.msExitFullscreen();
        }, o.t = function () {
          n.ifs ? o.x() : o.o();
        }, o.l = function () {
          r("addEventListener");
        }, o.q = function () {
          r("removeEventListener");
        };
      }(e), function (e) {
        var t = e.core,
            n = t.globalEventsController,
            o = t.windowResizeActioner,
            i = e.fs,
            r = e.resolve,
            s = r(U),
            a = r(V),
            c = r(G);
        n.attachListeners = function () {
          document.addEventListener("pointermove", a.listener), document.addEventListener("pointerup", c.listener), addEventListener("resize", o.runActions), document.addEventListener("keydown", s.listener), i.l();
        }, n.removeListeners = function () {
          document.removeEventListener("pointermove", a.listener), document.removeEventListener("pointerup", c.listener), removeEventListener("resize", o.runActions), document.removeEventListener("keydown", s.listener), i.q();
        };
      }(e), function (e) {
        var t = e.core.lightboxCloser,
            n = (0, e.resolve)($);

        t.closeLightbox = function () {
          n.isLightboxFadingOut || n.runActions();
        };
      }(e), function (e) {
        var t = e.data,
            n = e.core.scrollbarRecompensor;

        function o() {
          document.body.offsetHeight > innerHeight && (document.body.style.marginRight = t.scrollbarWidth + "px");
        }

        n.addRecompense = function () {
          "complete" === document.readyState ? o() : addEventListener("load", function () {
            o(), n.addRecompense = o;
          });
        }, n.removeRecompense = function () {
          document.body.style.removeProperty("margin-right");
        };
      }(e), function (e) {
        var t = e.core,
            n = t.slideChangeFacade,
            o = t.slideIndexChanger,
            i = t.stageManager;
        e.props.sources.length > 1 ? (n.changeToPrevious = function () {
          o.jumpTo(i.getPreviousSlideIndex());
        }, n.changeToNext = function () {
          o.jumpTo(i.getNextSlideIndex());
        }) : (n.changeToPrevious = function () {}, n.changeToNext = function () {});
      }(e), function (e) {
        var t = e.componentsServices,
            n = e.core,
            o = n.slideIndexChanger,
            i = n.sourceDisplayFacade,
            r = n.stageManager,
            s = e.elements,
            a = s.smw,
            c = s.sourceAnimationWrappers,
            l = e.isl,
            u = e.stageIndexes,
            d = e.sws;
        o.changeTo = function (e) {
          u.current = e, r.updateStageIndexes(), t.setSlideNumber(e + 1), i.displaySourcesWhichShouldBeDisplayed();
        }, o.jumpTo = function (e) {
          var t = u.previous,
              n = u.current,
              i = u.next,
              s = l[n],
              f = l[e];
          o.changeTo(e);

          for (var p = 0; p < a.length; p++) a[p].d();

          d.d(n), d.c(), requestAnimationFrame(function () {
            requestAnimationFrame(function () {
              var e = u.previous,
                  o = u.next;

              function p() {
                r.i(n) ? n === u.previous ? a[n].ne() : n === u.next && a[n].p() : (a[n].h(), a[n].n());
              }

              s && c[n].classList.add(m), f && c[u.current].classList.add(h), d.a(), void 0 !== e && e !== n && a[e].ne(), a[u.current].n(), void 0 !== o && o !== n && a[o].p(), d.b(t), d.b(i), l[n] ? setTimeout(p, 260) : p();
            });
          });
        };
      }(e), function (e) {
        var t = e.core.sourcesPointerDown,
            n = e.elements,
            o = n.smw,
            i = n.sources,
            r = e.sourcePointerProps,
            s = e.stageIndexes;

        t.listener = function (e) {
          "VIDEO" !== e.target.tagName && e.preventDefault(), r.isPointering = !0, r.downScreenX = e.screenX, r.swipedX = 0;
          var t = i[s.current];
          t && t.contains(e.target) ? r.isSourceDownEventTarget = !0 : r.isSourceDownEventTarget = !1;

          for (var n = 0; n < o.length; n++) o[n].d();
        };
      }(e), function (e) {
        var t = e.collections.sourcesRenderFunctions,
            n = e.core.sourceDisplayFacade,
            o = e.props,
            i = e.stageIndexes;

        function r(e) {
          t[e] && (t[e](), delete t[e]);
        }

        n.displaySourcesWhichShouldBeDisplayed = function () {
          if (o.loadOnlyCurrentSource) r(i.current);else for (var e in i) r(i[e]);
        };
      }(e), function (e) {
        var t = e.core.stageManager,
            n = e.elements,
            o = n.smw,
            i = n.sourceAnimationWrappers,
            r = e.isl,
            s = e.stageIndexes,
            a = e.sws;
        a.a = function () {
          for (var e in s) o[s[e]].s();
        }, a.b = function (e) {
          void 0 === e || t.i(e) || (o[e].h(), o[e].n());
        }, a.c = function () {
          for (var e in s) a.d(s[e]);
        }, a.d = function (e) {
          if (r[e]) {
            var t = i[e];
            K(t, g), K(t, h), K(t, m);
          }
        };
      }(e), function (e) {
        var t = e.collections.sourceSizers,
            n = e.core.windowResizeActioner,
            o = e.data,
            i = e.elements.smw,
            r = e.stageIndexes;

        n.runActions = function () {
          innerWidth < 992 ? o.maxSourceWidth = innerWidth : o.maxSourceWidth = .9 * innerWidth, o.maxSourceHeight = .9 * innerHeight;

          for (var e = 0; e < i.length; e++) i[e].d(), t[e] && t[e].adjustSize();

          var n = r.previous,
              s = r.next;
          void 0 !== n && i[n].ne(), void 0 !== s && i[s].p();
        };
      }(e);
    }

    function Z(e) {
      var t = e.componentsServices,
          n = e.core,
          o = n.eventsDispatcher,
          r = n.globalEventsController,
          s = n.scrollbarRecompensor,
          c = n.sourceDisplayFacade,
          u = n.stageManager,
          f = n.windowResizeActioner,
          p = e.data,
          h = e.elements,
          m = (e.props, e.stageIndexes),
          v = e.sws;

      function b() {
        var t, n;
        p.i = !0, p.scrollbarWidth = function () {
          var e = document.createElement("div"),
              t = e.style,
              n = document.createElement("div");
          t.visibility = "hidden", t.width = "100px", t.msOverflowStyle = "scrollbar", t.overflow = "scroll", n.style.width = "100%", document.body.appendChild(e);
          var o = e.offsetWidth;
          e.appendChild(n);
          var i = n.offsetWidth;
          return document.body.removeChild(e), o - i;
        }(), Q(e), h.container = document.createElement("div"), h.container.className = "".concat(i, "container ").concat(a, " ").concat(g), function (e) {
          var t = e.elements;
          t.slideSwipingHoverer = document.createElement("div"), t.slideSwipingHoverer.className = "".concat(i, "slide-swiping-hoverer ").concat(a, " ").concat(d);
        }(e), X(e), function (e) {
          var t = e.core.sourcesPointerDown,
              n = e.elements,
              o = e.props.sources,
              i = document.createElement("div");
          i.className = "".concat(d, " ").concat(a), n.container.appendChild(i), i.addEventListener("pointerdown", t.listener), n.sourceWrappersContainer = i;

          for (var r = 0; r < o.length; r++) D(e, r);
        }(e), e.props.sources.length > 1 && (n = (t = e).core.slideChangeFacade, B(t, n.changeToPrevious, "previous", "M18.271,9.212H3.615l4.184-4.184c0.306-0.306,0.306-0.801,0-1.107c-0.306-0.306-0.801-0.306-1.107,0L1.21,9.403C1.194,9.417,1.174,9.421,1.158,9.437c-0.181,0.181-0.242,0.425-0.209,0.66c0.005,0.038,0.012,0.071,0.022,0.109c0.028,0.098,0.075,0.188,0.142,0.271c0.021,0.026,0.021,0.061,0.045,0.085c0.015,0.016,0.034,0.02,0.05,0.033l5.484,5.483c0.306,0.307,0.801,0.307,1.107,0c0.306-0.305,0.306-0.801,0-1.105l-4.184-4.185h14.656c0.436,0,0.788-0.353,0.788-0.788S18.707,9.212,18.271,9.212z"), B(t, n.changeToNext, "next", "M1.729,9.212h14.656l-4.184-4.184c-0.307-0.306-0.307-0.801,0-1.107c0.305-0.306,0.801-0.306,1.106,0l5.481,5.482c0.018,0.014,0.037,0.019,0.053,0.034c0.181,0.181,0.242,0.425,0.209,0.66c-0.004,0.038-0.012,0.071-0.021,0.109c-0.028,0.098-0.075,0.188-0.143,0.271c-0.021,0.026-0.021,0.061-0.045,0.085c-0.015,0.016-0.034,0.02-0.051,0.033l-5.483,5.483c-0.306,0.307-0.802,0.307-1.106,0c-0.307-0.305-0.307-0.801,0-1.105l4.184-4.185H1.729c-0.436,0-0.788-0.353-0.788-0.788S1.293,9.212,1.729,9.212z")), function (e) {
          for (var t = e.props.sources, n = e.resolve, o = n(L), i = n(H), r = n(R, [o, i]), s = 0; s < t.length; s++) if ("string" == typeof t[s]) {
            var a = r.getTypeSetByClientForIndex(s);
            if (a) i.runActionsForSourceTypeAndIndex(a, s);else {
              var c = o.getSourceTypeFromLocalStorageByUrl(t[s]);
              c ? i.runActionsForSourceTypeAndIndex(c, s) : r.retrieveTypeWithXhrForIndex(s);
            }
          } else i.runActionsForSourceTypeAndIndex("custom", s);
        }(e), o.dispatch("onInit");
      }

      e.open = function () {
        var n = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
            i = m.previous,
            a = m.current,
            d = m.next;
        m.current = n, p.i || S(e), u.updateStageIndexes(), p.i ? (v.c(), v.a(), v.b(i), v.b(a), v.b(d), o.dispatch("onShow")) : b(), c.displaySourcesWhichShouldBeDisplayed(), t.setSlideNumber(n + 1), document.body.appendChild(h.container), document.documentElement.classList.add(l), s.addRecompense(), r.attachListeners(), f.runActions(), h.smw[m.current].n(), o.dispatch("onOpen");
      };
    }

    function ee(e, t, n) {
      return (ee = te() ? Reflect.construct.bind() : function (e, t, n) {
        var o = [null];
        o.push.apply(o, t);
        var i = new (Function.bind.apply(e, o))();
        return n && ne(i, n.prototype), i;
      }).apply(null, arguments);
    }

    function te() {
      if ("undefined" == typeof Reflect || !Reflect.construct) return !1;
      if (Reflect.construct.sham) return !1;
      if ("function" == typeof Proxy) return !0;

      try {
        return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})), !0;
      } catch (e) {
        return !1;
      }
    }

    function ne(e, t) {
      return (ne = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function (e, t) {
        return e.__proto__ = t, e;
      })(e, t);
    }

    function oe(e) {
      return function (e) {
        if (Array.isArray(e)) return ie(e);
      }(e) || function (e) {
        if ("undefined" != typeof Symbol && null != e[Symbol.iterator] || null != e["@@iterator"]) return Array.from(e);
      }(e) || function (e, t) {
        if (!e) return;
        if ("string" == typeof e) return ie(e, t);
        var n = Object.prototype.toString.call(e).slice(8, -1);
        "Object" === n && e.constructor && (n = e.constructor.name);
        if ("Map" === n || "Set" === n) return Array.from(e);
        if ("Arguments" === n || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)) return ie(e, t);
      }(e) || function () {
        throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
      }();
    }

    function ie(e, t) {
      (null == t || t > e.length) && (t = e.length);

      for (var n = 0, o = new Array(t); n < t; n++) o[n] = e[n];

      return o;
    }

    function re() {
      for (var e = document.getElementsByTagName("a"), t = function (t) {
        if (!e[t].hasAttribute("data-fslightbox")) return "continue";
        var n = e[t].hasAttribute("data-href") ? e[t].getAttribute("data-href") : e[t].getAttribute("href");
        if (!n) return console.warn('The "data-fslightbox" attribute was set without the "href" attribute.'), "continue";
        var o = e[t].getAttribute("data-fslightbox");
        fsLightboxInstances[o] || (fsLightboxInstances[o] = new FsLightbox());
        var i = null;
        "#" === n.charAt(0) ? (i = document.getElementById(n.substring(1)).cloneNode(!0)).removeAttribute("id") : i = n, fsLightboxInstances[o].props.sources.push(i), fsLightboxInstances[o].elements.a.push(e[t]);
        var r = fsLightboxInstances[o].props.sources.length - 1;
        e[t].onclick = function (e) {
          e.preventDefault(), fsLightboxInstances[o].open(r);
        }, d("types", "data-type"), d("videosPosters", "data-video-poster"), d("customClasses", "data-class"), d("customClasses", "data-custom-class");

        for (var s = ["href", "data-fslightbox", "data-href", "data-type", "data-video-poster", "data-class", "data-custom-class"], a = e[t].attributes, c = fsLightboxInstances[o].props.customAttributes, l = 0; l < a.length; l++) if (-1 === s.indexOf(a[l].name) && "data-" === a[l].name.substr(0, 5)) {
          c[r] || (c[r] = {});
          var u = a[l].name.substr(5);
          c[r][u] = a[l].value;
        }

        function d(n, i) {
          e[t].hasAttribute(i) && (fsLightboxInstances[o].props[n][r] = e[t].getAttribute(i));
        }
      }, n = 0; n < e.length; n++) t(n);

      var o = Object.keys(fsLightboxInstances);
      window.fsLightbox = fsLightboxInstances[o[o.length - 1]];
    }

    window.FsLightbox = function () {
      var e = this;
      this.props = {
        sources: [],
        customAttributes: [],
        customClasses: [],
        types: [],
        videosPosters: [],
        slideDistance: .3
      }, this.data = {
        isFullscreenOpen: !1,
        maxSourceWidth: 0,
        maxSourceHeight: 0,
        scrollbarWidth: 0
      }, this.isl = [], this.sourcePointerProps = {
        downScreenX: null,
        isPointering: !1,
        isSourceDownEventTarget: !1,
        swipedX: 0
      }, this.stageIndexes = {}, this.elements = {
        a: [],
        container: null,
        slideSwipingHoverer: null,
        smw: [],
        sourceWrappersContainer: null,
        sources: [],
        sourceAnimationWrappers: []
      }, this.componentsServices = {
        setSlideNumber: function () {}
      }, this.resolve = function (t) {
        var n = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        return n.unshift(e), ee(t, oe(n));
      }, this.collections = {
        sourceLoadHandlers: [],
        sourcesRenderFunctions: [],
        sourceSizers: []
      }, this.core = {
        eventsDispatcher: {},
        globalEventsController: {},
        lightboxCloser: {},
        lightboxUpdater: {},
        scrollbarRecompensor: {},
        slideChangeFacade: {},
        slideIndexChanger: {},
        sourcesPointerDown: {},
        sourceDisplayFacade: {},
        stageManager: {},
        windowResizeActioner: {}
      }, this.fs = {}, this.sws = {}, Z(this), this.close = function () {
        return e.core.lightboxCloser.closeLightbox();
      };
    }, window.fsLightboxInstances = {}, re(), window.refreshFsLightbox = function () {
      for (var e in fsLightboxInstances) {
        var t = fsLightboxInstances[e].props;
        fsLightboxInstances[e] = new FsLightbox(), fsLightboxInstances[e].props = t, fsLightboxInstances[e].props.sources = [], fsLightboxInstances[e].elements.a = [];
      }

      re();
    };
  }]);
});

/***/ }),

/***/ "./Resources/Private/JavaScript/components/job.js":
/*!********************************************************!*\
  !*** ./Resources/Private/JavaScript/components/job.js ***!
  \********************************************************/
/***/ (function() {

document.addEventListener("DOMContentLoaded", function () {
  const jobArticle = document.querySelector('.article-job');
  const jobUuid = jobArticle?.getAttribute('data-job-uuid');

  if (jobArticle && !jobUuid) {
    console.warn('No UUID available.');
  }

  if (jobUuid) {
    // Reusable function to load tracking pixels without appending to DOM
    const loadTrackingPixel = url => {
      const pixel = new Image();
      pixel.src = url;

      pixel.onerror = () => console.error(`Failed to load pixel: ${url}`);
    }; // Track page view


    loadTrackingPixel(`https://deingenieur.api.exenzo.com/api/public/v1/event/${jobUuid}/view.png`); // Track button clicks

    const jobButtons = document.querySelectorAll('.btn--job');
    jobButtons.forEach(button => {
      button.addEventListener('click', () => {
        loadTrackingPixel(`https://deingenieur.api.exenzo.com/api/public/v1/event/${jobUuid}/apply_start.png`);
      });
    }); // Track clicks on links in the content component, excluding .btn--job links

    const contentCollection = document.querySelector('.col--content-collection');

    if (contentCollection) {
      const links = contentCollection.querySelectorAll('a');
      links.forEach(link => {
        if (!link.classList.contains('btn--job')) {
          link.addEventListener('click', () => {
            loadTrackingPixel(`https://deingenieur.api.exenzo.com/api/public/v1/event/${jobUuid}/click_out.png?url=${encodeURIComponent(link.href)}`);
          });
        }
      });
    }
  }
});

/***/ }),

/***/ "./Resources/Private/JavaScript/components/offcanvas.js":
/*!**************************************************************!*\
  !*** ./Resources/Private/JavaScript/components/offcanvas.js ***!
  \**************************************************************/
/***/ (function() {

/**
 * Offcanvas Navigation
 *
 * This script handles the functionality of an offcanvas navigation menu, including opening and closing
 * the offcanvas, toggling classes, and handling submenu toggles.
 */
(function () {
  // Get the navigation button, offcanvas element, and offcanvas backdrop
  const html = document.documentElement;
  const navButton = document.getElementById('btn-nav-toggle');
  const offcanvas = document.getElementById('offcanvas');
  const offcanvasBackdrop = document.getElementById('offcanvas-backdrop'); // Get all elements with the class 'submenu-toggle'

  const submenuToggles = document.querySelectorAll('.submenu-toggle');
  /**
   * Add click event listeners to each submenu toggle element.
   * Toggles the 'dropdown-active' class on the parent element.
   */

  submenuToggles.forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      // Toggle the 'dropdown-active' class on the parent element
      this.parentElement.classList.toggle('dropdown-active');
    });
  });
  /**
   * Close the offcanvas menu.
   * Removes classes and attributes to close the offcanvas, update the navigation button,
   * and reset submenu toggles.
   */

  function closeOffcanvas() {
    offcanvas.classList.remove('is-open');
    html.removeAttribute('data-offcanvas');
    html.classList.remove('has-nav-open');
    html.classList.add('has-nav-closed'); // Remove 'dropdown-active' from submenu toggles

    submenuToggles.forEach(function (toggle) {
      toggle.parentElement.classList.remove('dropdown-active');
    });
  }
  /**
   * Open the offcanvas menu.
   * Toggles classes and attributes to open the offcanvas, update the navigation button,
   * and reset submenu toggles.
   */


  function openOffcanvas() {
    html.classList.toggle('has-nav-open');
    html.classList.remove('has-nav-closed');
    offcanvas.classList.toggle('is-open'); // Remove 'dropdown-active' from submenu toggles

    submenuToggles.forEach(function (toggle) {
      toggle.parentElement.classList.remove('dropdown-active');
    }); // Toggle the 'data-offcanvas' attribute on the 'html' element

    if (html.hasAttribute('data-offcanvas')) {
      html.removeAttribute('data-offcanvas');
    } else {
      html.setAttribute('data-offcanvas', 'open');
    }
  } // Add event listeners for closing the offcanvas on backdrop click and opening it on navigation button click


  offcanvasBackdrop.addEventListener('click', closeOffcanvas);
  navButton.addEventListener('click', openOffcanvas);
})();

/***/ }),

/***/ "./Resources/Private/JavaScript/components/open-in-app-banner.js":
/*!***********************************************************************!*\
  !*** ./Resources/Private/JavaScript/components/open-in-app-banner.js ***!
  \***********************************************************************/
/***/ (function() {

(function () {
  const banner = document.getElementById('di-open-in-app-banner');
  if (!banner) return;
  const cta = document.getElementById('diAppBannerCta');
  const closeBtn = document.getElementById('diAppBannerClose');
  if (!cta) return;
  const dismissedKey = 'di_app_banner_dismissed_v1';
  const appleBannerFallbackDelay = 1500;

  const getDismissedState = function () {
    try {
      return localStorage.getItem(dismissedKey) === '1';
    } catch (error) {
      return false;
    }
  };

  const setDismissedState = function () {
    try {
      localStorage.setItem(dismissedKey, '1');
    } catch (error) {}
  };

  const params = new URLSearchParams(window.location.search);
  const isInAppParam = params.get('inapp') === '1';
  const dismissed = getDismissedState();
  const ua = navigator.userAgent || '';
  const platform = navigator.platform || '';
  const maxTouchPoints = navigator.maxTouchPoints || 0;
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || platform === 'MacIntel' && maxTouchPoints > 1;
  const isAndroid = /Android/i.test(ua);
  const isMobileDevice = isIOS || isAndroid;
  const isIOSSafari = isIOS && /Safari/i.test(ua) && !/CriOS|FxiOS|EdgiOS|OPT\//i.test(ua);
  const isIOSWebView = isIOS && !/Safari/i.test(ua);
  const isAndroidWebView = isAndroid && /\bwv\b/i.test(ua);

  if (!isMobileDevice || dismissed || isInAppParam || isIOSWebView || isAndroidWebView) {
    return;
  }

  const currentUrl = banner.getAttribute('data-current-url') || window.location.href;
  const iosStoreUrl = banner.getAttribute('data-ios-store-url') || '';
  const androidStoreUrl = banner.getAttribute('data-android-store-url') || '';

  const setupBanner = function () {
    if (isIOS) {
      cta.href = iosStoreUrl || currentUrl;
      cta.textContent = 'Download';
    } else if (isAndroid) {
      cta.href = androidStoreUrl || currentUrl;
      cta.textContent = 'Download'; // Gebruik dit later als Android App Links goed werken:
      // cta.href = currentUrl;
      // cta.textContent = 'Open';
    } else {
      return;
    }

    banner.hidden = false;
  };

  if (isIOSSafari) {
    window.setTimeout(function () {
      if (!getDismissedState()) {
        setupBanner();
      }
    }, appleBannerFallbackDelay);
  } else {
    setupBanner();
  }

  closeBtn?.addEventListener('click', function () {
    banner.hidden = true;
    setDismissedState();
  });
})();

/***/ }),

/***/ "./Resources/Private/JavaScript/components/responsive-background-image.js":
/*!********************************************************************************!*\
  !*** ./Resources/Private/JavaScript/components/responsive-background-image.js ***!
  \********************************************************************************/
/***/ (function(__unused_webpack_module, __unused_webpack_exports, __webpack_require__) {

__webpack_require__(/*! intersection-observer */ "./node_modules/intersection-observer/intersection-observer.js"); // Responsive Background images
// ----------------------------


const body = document.body;
const inBackend = body.classList.contains('neos-backend');
const intersectionObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    let element = entry.target;
    let img = element.querySelector('img');
    let computedStyle = window.getComputedStyle(element);
    let src = computedStyle.getPropertyValue('background-image').replace(/url\(['"]?(.*?)['"]?\)/i, '$1');

    function update() {
      let newSrc = img.currentSrc || img.src;

      if (newSrc !== src) {
        src = newSrc;
        element.style.backgroundImage = `url("${src}")`;
        element.classList.add('ready');
      }

      observer.unobserve(element);
    }

    if (entry.isIntersecting) {
      img.complete ? update() : img.addEventListener('load', update);
    }
  });
}, {
  rootMargin: '100px'
});

function responsiveBackgroundImage(element) {
  const img = element.querySelector('img');

  if (!img) {
    return;
  }

  intersectionObserver.observe(element);
}

document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('[data-responsive-background-image]');
  elements.forEach(responsiveBackgroundImage);

  if (inBackend) {
    document.addEventListener('Neos.NodeSelected', event => {
      // Re-apply responsive images when node changed/selected
      const selectedElement = event.detail.element;

      if (selectedElement && selectedElement.hasAttribute('data-responsive-background-image')) {
        responsiveBackgroundImage(selectedElement);
      }
    });
  }
});

/***/ }),

/***/ "./Resources/Private/JavaScript/components/sharer.js":
/*!***********************************************************!*\
  !*** ./Resources/Private/JavaScript/components/sharer.js ***!
  \***********************************************************/
/***/ (function() {

/**
 * @preserve
 * Sharer.js
 *
 * @description Create your own social share buttons
 * @version 0.5.1
 * @author Ellison Leao <ellisonleao@gmail.com>
 * @license MIT
 *
 */
(function (window, document) {
  'use strict';
  /**
   * @constructor
   */

  var Sharer = function (elem) {
    this.elem = elem;
  };
  /**
   *  @function init
   *  @description bind the events for multiple sharer elements
   *  @returns {Empty}
   */


  Sharer.init = function () {
    var elems = document.querySelectorAll('[data-sharer]'),
        i,
        l = elems.length;

    for (i = 0; i < l; i++) {
      elems[i].addEventListener('click', Sharer.add);
    }
  };
  /**
   *  @function add
   *  @description bind the share event for a single dom element
   *  @returns {Empty}
   */


  Sharer.add = function (elem) {
    var target = elem.currentTarget || elem.srcElement;
    var sharer = new Sharer(target);
    sharer.share();
  }; // instance methods


  Sharer.prototype = {
    constructor: Sharer,

    /**
     *  @function getValue
     *  @description Helper to get the attribute of a DOM element
     *  @param {String} attr DOM element attribute
     *  @returns {String|Empty} returns the attr value or empty string
     */
    getValue: function (attr) {
      var val = this.elem.getAttribute('data-' + attr); // handing facebook hashtag attribute

      if (val && attr === 'hashtag') {
        if (!val.startsWith('#')) {
          val = '#' + val;
        }
      }

      return val === null ? '' : val;
    },

    /**
     * @event share
     * @description Main share event. Will pop a window or redirect to a link
     * based on the data-sharer attribute.
     */
    share: function () {
      var sharer = this.getValue('sharer').toLowerCase(),
          sharers = {
        facebook: {
          shareUrl: 'https://www.facebook.com/sharer/sharer.php',
          params: {
            u: this.getValue('url'),
            hashtag: this.getValue('hashtag'),
            quote: this.getValue('quote')
          }
        },
        linkedin: {
          shareUrl: 'https://www.linkedin.com/shareArticle',
          params: {
            url: this.getValue('url'),
            mini: true
          }
        },
        twitter: {
          shareUrl: 'https://twitter.com/intent/tweet',
          params: {
            text: this.getValue('title'),
            url: this.getValue('url'),
            hashtags: this.getValue('hashtags'),
            via: this.getValue('via'),
            related: this.getValue('related'),
            in_reply_to: this.getValue('in_reply_to')
          }
        },
        x: {
          shareUrl: 'https://x.com/intent/tweet',
          params: {
            text: this.getValue('title'),
            url: this.getValue('url'),
            hashtags: this.getValue('hashtags'),
            via: this.getValue('via'),
            related: this.getValue('related'),
            in_reply_to: this.getValue('in_reply_to')
          }
        },
        threads: {
          shareUrl: 'https://threads.net/intent/post',
          params: {
            text: this.getValue('title') + ' ' + this.getValue('url')
          }
        },
        bluesky: {
          shareUrl: 'https://bsky.app/intent/compose',
          params: {
            text: this.getValue('title') + ' ' + this.getValue('url')
          }
        },
        email: {
          shareUrl: 'mailto:' + this.getValue('to'),
          params: {
            subject: this.getValue('subject'),
            body: this.getValue('title') + '\n' + this.getValue('url')
          }
        },
        whatsapp: {
          shareUrl: this.getValue('web') === 'true' ? 'https://web.whatsapp.com/send' : 'https://wa.me/',
          params: {
            phone: this.getValue('to'),
            text: this.getValue('title') + ' ' + this.getValue('url')
          }
        },
        telegram: {
          shareUrl: 'https://t.me/share',
          params: {
            text: this.getValue('title'),
            url: this.getValue('url')
          }
        },
        viber: {
          shareUrl: 'viber://forward',
          params: {
            text: this.getValue('title') + ' ' + this.getValue('url')
          }
        },
        line: {
          shareUrl: 'http://line.me/R/msg/text/?' + encodeURIComponent(this.getValue('title') + ' ' + this.getValue('url'))
        },
        pinterest: {
          shareUrl: 'https://www.pinterest.com/pin/create/button/',
          params: {
            url: this.getValue('url'),
            media: this.getValue('image'),
            description: this.getValue('description')
          }
        },
        tumblr: {
          shareUrl: 'http://tumblr.com/widgets/share/tool',
          params: {
            canonicalUrl: this.getValue('url'),
            content: this.getValue('url'),
            posttype: 'link',
            title: this.getValue('title'),
            caption: this.getValue('caption'),
            tags: this.getValue('tags')
          }
        },
        hackernews: {
          shareUrl: 'https://news.ycombinator.com/submitlink',
          params: {
            u: this.getValue('url'),
            t: this.getValue('title')
          }
        },
        reddit: {
          shareUrl: 'https://www.reddit.com/submit',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title')
          }
        },
        vk: {
          shareUrl: 'http://vk.com/share.php',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title'),
            description: this.getValue('caption'),
            image: this.getValue('image')
          }
        },
        xing: {
          shareUrl: 'https://www.xing.com/social/share/spi',
          params: {
            url: this.getValue('url')
          }
        },
        buffer: {
          shareUrl: 'https://buffer.com/add',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title'),
            via: this.getValue('via'),
            picture: this.getValue('picture')
          }
        },
        instapaper: {
          shareUrl: 'http://www.instapaper.com/edit',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title'),
            description: this.getValue('description')
          }
        },
        pocket: {
          shareUrl: 'https://getpocket.com/save',
          params: {
            url: this.getValue('url')
          }
        },
        mashable: {
          shareUrl: 'https://mashable.com/submit',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title')
          }
        },
        mix: {
          shareUrl: 'https://mix.com/add',
          params: {
            url: this.getValue('url')
          }
        },
        flipboard: {
          shareUrl: 'https://share.flipboard.com/bookmarklet/popout',
          params: {
            v: 2,
            title: this.getValue('title'),
            url: this.getValue('url'),
            t: Date.now()
          }
        },
        weibo: {
          shareUrl: 'http://service.weibo.com/share/share.php',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title'),
            pic: this.getValue('image'),
            appkey: this.getValue('appkey'),
            ralateUid: this.getValue('ralateuid'),
            language: 'zh_cn'
          }
        },
        blogger: {
          shareUrl: 'https://www.blogger.com/blog-this.g',
          params: {
            u: this.getValue('url'),
            n: this.getValue('title'),
            t: this.getValue('description')
          }
        },
        baidu: {
          shareUrl: 'http://cang.baidu.com/do/add',
          params: {
            it: this.getValue('title'),
            iu: this.getValue('url')
          }
        },
        douban: {
          shareUrl: 'https://www.douban.com/share/service',
          params: {
            name: this.getValue('name'),
            href: this.getValue('url'),
            image: this.getValue('image'),
            comment: this.getValue('description')
          }
        },
        okru: {
          shareUrl: 'https://connect.ok.ru/dk',
          params: {
            'st.cmd': 'WidgetSharePreview',
            'st.shareUrl': this.getValue('url'),
            title: this.getValue('title')
          }
        },
        mailru: {
          shareUrl: 'http://connect.mail.ru/share',
          params: {
            share_url: this.getValue('url'),
            linkname: this.getValue('title'),
            linknote: this.getValue('description'),
            type: 'page'
          }
        },
        evernote: {
          shareUrl: 'https://www.evernote.com/clip.action',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title')
          }
        },
        skype: {
          shareUrl: 'https://web.skype.com/share',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title')
          }
        },
        delicious: {
          shareUrl: 'https://del.icio.us/post',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title')
          }
        },
        sms: {
          shareUrl: 'sms://',
          params: {
            body: this.getValue('body')
          }
        },
        trello: {
          shareUrl: 'https://trello.com/add-card',
          params: {
            url: this.getValue('url'),
            name: this.getValue('title'),
            desc: this.getValue('description'),
            mode: 'popup'
          }
        },
        messenger: {
          shareUrl: 'fb-messenger://share',
          params: {
            link: this.getValue('url')
          }
        },
        odnoklassniki: {
          shareUrl: 'https://connect.ok.ru/dk',
          params: {
            st: {
              cmd: 'WidgetSharePreview',
              deprecated: 1,
              shareUrl: this.getValue('url')
            }
          }
        },
        meneame: {
          shareUrl: 'https://www.meneame.net/submit',
          params: {
            url: this.getValue('url')
          }
        },
        diaspora: {
          shareUrl: 'https://share.diasporafoundation.org',
          params: {
            title: this.getValue('title'),
            url: this.getValue('url')
          }
        },
        googlebookmarks: {
          shareUrl: 'https://www.google.com/bookmarks/mark',
          params: {
            op: 'edit',
            bkmk: this.getValue('url'),
            title: this.getValue('title')
          }
        },
        qzone: {
          shareUrl: 'https://sns.qzone.qq.com/cgi-bin/qzshare/cgi_qzshare_onekey',
          params: {
            url: this.getValue('url')
          }
        },
        refind: {
          shareUrl: 'https://refind.com',
          params: {
            url: this.getValue('url')
          }
        },
        surfingbird: {
          shareUrl: 'https://surfingbird.ru/share',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title'),
            description: this.getValue('description')
          }
        },
        yahoomail: {
          shareUrl: 'http://compose.mail.yahoo.com',
          params: {
            to: this.getValue('to'),
            subject: this.getValue('subject'),
            body: this.getValue('body')
          }
        },
        wordpress: {
          shareUrl: 'https://wordpress.com/wp-admin/press-this.php',
          params: {
            u: this.getValue('url'),
            t: this.getValue('title'),
            s: this.getValue('title')
          }
        },
        amazon: {
          shareUrl: 'https://www.amazon.com/gp/wishlist/static-add',
          params: {
            u: this.getValue('url'),
            t: this.getValue('title')
          }
        },
        pinboard: {
          shareUrl: 'https://pinboard.in/add',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title'),
            description: this.getValue('description')
          }
        },
        threema: {
          shareUrl: 'threema://compose',
          params: {
            text: this.getValue('text'),
            id: this.getValue('id')
          }
        },
        kakaostory: {
          shareUrl: 'https://story.kakao.com/share',
          params: {
            url: this.getValue('url')
          }
        },
        yummly: {
          shareUrl: 'http://www.yummly.com/urb/verify',
          params: {
            url: this.getValue('url'),
            title: this.getValue('title'),
            yumtype: 'button'
          }
        }
      },
          s = sharers[sharer]; // custom popups sizes

      if (s) {
        s.width = this.getValue('width');
        s.height = this.getValue('height');
      }

      return s !== undefined ? this.urlSharer(s) : false;
    },

    /**
     * @event urlSharer
     * @param {Object} sharer
     */
    urlSharer: function (sharer) {
      var p = sharer.params || {},
          keys = Object.keys(p),
          i,
          str = keys.length > 0 ? '?' : '';

      for (i = 0; i < keys.length; i++) {
        if (str !== '?') {
          str += '&';
        }

        if (p[keys[i]]) {
          str += keys[i] + '=' + encodeURIComponent(p[keys[i]]);
        }
      }

      sharer.shareUrl += str;
      var isLink = this.getValue('link') === 'true';
      var isBlank = this.getValue('blank') === 'true';

      if (isLink) {
        if (isBlank) {
          window.open(sharer.shareUrl, '_blank');
        } else {
          window.location.href = sharer.shareUrl;
        }
      } else {
        // defaults to popup if no data-link is provided
        var popWidth = sharer.width || 600,
            popHeight = sharer.height || 480,
            left = window.innerWidth / 2 - popWidth / 2 + window.screenX,
            top = window.innerHeight / 2 - popHeight / 2 + window.screenY,
            popParams = 'scrollbars=no, width=' + popWidth + ', height=' + popHeight + ', top=' + top + ', left=' + left,
            newWindow = window.open(sharer.shareUrl, '', popParams);

        if (window.focus) {
          newWindow.focus();
        }
      }
    }
  }; // adding sharer events on domcontentload

  if (document.readyState === 'complete' || document.readyState !== 'loading') {
    Sharer.init();
  } else {
    document.addEventListener('DOMContentLoaded', Sharer.init);
  } // exporting sharer for external usage


  window.Sharer = Sharer;
})(window, document);

/***/ }),

/***/ "./Resources/Private/JavaScript/index.js":
/*!***********************************************!*\
  !*** ./Resources/Private/JavaScript/index.js ***!
  \***********************************************/
/***/ (function(__unused_webpack_module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _components_accordion__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./components/accordion */ "./Resources/Private/JavaScript/components/accordion.js");
/* harmony import */ var _components_accordion__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_components_accordion__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _components_offcanvas__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./components/offcanvas */ "./Resources/Private/JavaScript/components/offcanvas.js");
/* harmony import */ var _components_offcanvas__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_components_offcanvas__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _components_responsive_background_image__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./components/responsive-background-image */ "./Resources/Private/JavaScript/components/responsive-background-image.js");
/* harmony import */ var _components_responsive_background_image__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_components_responsive_background_image__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _components_carousel__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/carousel */ "./Resources/Private/JavaScript/components/carousel.js");
/* harmony import */ var _components_event_layout_switch__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/event-layout-switch */ "./Resources/Private/JavaScript/components/event-layout-switch.js");
/* harmony import */ var _components_event_layout_switch__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_components_event_layout_switch__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_sharer__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/sharer */ "./Resources/Private/JavaScript/components/sharer.js");
/* harmony import */ var _components_sharer__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_components_sharer__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _components_fslightbox__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/fslightbox */ "./Resources/Private/JavaScript/components/fslightbox.js");
/* harmony import */ var _components_fslightbox__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_components_fslightbox__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _components_fetching_board_members__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/fetching-board-members */ "./Resources/Private/JavaScript/components/fetching-board-members.js");
/* harmony import */ var _components_fetching_board_members__WEBPACK_IMPORTED_MODULE_7___default = /*#__PURE__*/__webpack_require__.n(_components_fetching_board_members__WEBPACK_IMPORTED_MODULE_7__);
/* harmony import */ var _components_job__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/job */ "./Resources/Private/JavaScript/components/job.js");
/* harmony import */ var _components_job__WEBPACK_IMPORTED_MODULE_8___default = /*#__PURE__*/__webpack_require__.n(_components_job__WEBPACK_IMPORTED_MODULE_8__);
/* harmony import */ var _components_open_in_app_banner__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/open-in-app-banner */ "./Resources/Private/JavaScript/components/open-in-app-banner.js");
/* harmony import */ var _components_open_in_app_banner__WEBPACK_IMPORTED_MODULE_9___default = /*#__PURE__*/__webpack_require__.n(_components_open_in_app_banner__WEBPACK_IMPORTED_MODULE_9__);
 // import './components/navigation-switcher';











(function () {
  const body = document.body;
  /**
   * Remove preload class
   */

  window.addEventListener('load', function () {
    body.classList.remove('preload');
  });
  /**
   * Sticky scroll
   *
   * Attach a scroll event listener to the window
   */

  window.onscroll = function () {
    // Select the secondary header and main header elements
    const secondaryHeader = document.querySelector('.secondary-header');
    const header = document.querySelector('.main-header');

    if (secondaryHeader) {
      // Check if the vertical scroll position is greater than the height of the secondary header
      // If true, add the 'sticky' class to the main header; otherwise, remove the 'sticky' class
      if (window.scrollY > secondaryHeader.offsetHeight) {
        header.classList.add('sticky');
      } else {
        header.classList.remove('sticky');
      }
    }
  };
  /**
   * Whitelisted Domains Checker
   *
   * This script checks if the referring domain is whitelisted before enabling specific functionality.
   */


  document.addEventListener("DOMContentLoaded", function () {
    // Regular expression to match whitelisted domains: kivi.local, kivi.nl, kivi.staging
    const whitelistedDomainsRegex = /kivi\.local|kivi\.nl|kivi\.staging/; // Get the referrer URL from the current document

    const domainToCheck = document.referrer; // Check if the referrer URL matches the whitelisted domains

    const isWhitelisted = whitelistedDomainsRegex.test(domainToCheck);
    /**
     * Function to navigate back in the history.
     */

    function goBack() {
      window.history.go(-1);
    } // If the referrer URL is whitelisted, set up a click event listener for the back button


    if (isWhitelisted) {
      const backButton = document.getElementById("backButton");

      if (backButton) {
        backButton.addEventListener("click", goBack);
      }
    } else {
      // Add a CSS class to the body for external pages
      document.body.classList.add("prevExternalPage");
    }
  });
  /**
   * Mobile department menu toggle
   */

  document.addEventListener('DOMContentLoaded', event => {
    // Check if the element with the id 'departmentMenu' exists
    const departmentMenu = document.getElementById('departmentMenu');

    if (departmentMenu) {
      // Add click event listener to toggle aria-expanded attribute
      departmentMenu.addEventListener('click', function () {
        // Get the current value of aria-expanded
        const isExpanded = departmentMenu.getAttribute('aria-expanded') === 'true'; // Toggle the value of aria-expanded

        departmentMenu.setAttribute('aria-expanded', !isExpanded);
      });
    }
  });
  /**
   * 'Paywall' for premium articles
   */

  document.addEventListener('DOMContentLoaded', function () {
    // Select the button by its class
    const closeButton = document.querySelector('.btn-close-wall'); // Select the wall div by its class

    const wall = document.querySelector('.wall-popup'); // Check if both elements are present in the DOM before adding the event listener

    if (closeButton && wall) {
      closeButton.addEventListener('click', function () {
        // Add 'wall-closed' class to the wall
        wall.classList.add('wall-closed'); // Check if the body has the class before attempting to remove it

        if (document.body.classList.contains('page--premium')) {
          document.body.classList.add('page--premium-scroll');
        }
      });
    }
  }); // Wait for the DOM to load

  document.addEventListener("DOMContentLoaded", () => {
    const openFilterButton = document.getElementById("openFilterButton");
    const closeFilterButton = document.getElementById("closeFilterButton");
    const extraFilterGroup = document.querySelector(".extra-filter-group");

    if (extraFilterGroup) {
      // Add event listener for the open filter button
      openFilterButton.addEventListener("click", event => {
        event.preventDefault(); // Prevent default button behavior if necessary

        openFilterButton.classList.toggle("active"); // Add 'active' class to the extra-filter-group if the button is active

        if (openFilterButton.classList.contains("active")) {
          extraFilterGroup.classList.add("active");
        } else {
          extraFilterGroup.classList.remove("active");
        }
      }); // Add event listener for the close filter button

      closeFilterButton.addEventListener("click", event => {
        event.preventDefault(); // Prevent default button behavior if necessary

        openFilterButton.classList.remove("active"); // Remove active class from the open filter button

        extraFilterGroup.classList.remove("active"); // Remove active class from the extra filter group
      });
    }
  });
  /**
   * Automatically submits the search form when a new sorting option is selected.
   * This improves user experience by eliminating the need to click the search button.
   */

  document.addEventListener("DOMContentLoaded", function () {
    const searchForm = document.querySelector("form[role='search']");

    if (searchForm) {
      const selectElement = searchForm.querySelector("select[name='order']");

      if (selectElement) {
        selectElement.addEventListener("change", function () {
          searchForm.submit();
        });
      }
    }
  });
  /**
   * Adds a loading state to the final submit button of Neos forms.
   * The loading state prevents double clicks by disabling pointer events
   * and shows a spinner for better user feedback.
   * It works with multiple forms on one page and only applies
   * to the actual submit button (not Next/Previous).
   */

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('form').forEach(function (form) {
      const setBusy = btn => {
        if (!btn || btn.dataset.busy === '1') return;
        btn.dataset.busy = '1';
        btn.classList.add('is-loading');
        btn.setAttribute('aria-busy', 'true');
      };

      const resetBusy = () => {
        form.querySelectorAll('.js-form-submit').forEach(function (btn) {
          if (btn.dataset.busy === '1') {
            btn.classList.remove('is-loading');
            btn.removeAttribute('aria-busy');
            delete btn.dataset.busy;
          }
        });
      };

      form.querySelectorAll('.js-form-submit').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (form.checkValidity()) setBusy(btn);else resetBusy();
        });
      });
      form.addEventListener('invalid', resetBusy, true);
      form.addEventListener('submit', function (e) {
        if (e.submitter && e.submitter.classList.contains('js-form-submit')) {
          if (form.checkValidity()) setBusy(e.submitter);else resetBusy();
        }
      });
      window.addEventListener('pageshow', function () {
        resetBusy();
      });
    });
  });

  if (document.getElementById('jobs')) {
    new JobsWidget({
      baseURL: 'https://deingenieur.api.exenzo.com',
      jobPostLink: 'https://vacatures.deingenieur.nl?utm_source=vacatures',
      jobPostText: 'Zoek je hoogopgeleide technici? Plaats je vacature op het grootste ingenieursplatform van Nederland.',
      josPerPage: 10,
      jobBoardId: 1,
      jobOpenUrl: true,
      gaKey: 'null',
      mapsApiKey: 'PROVIDED MAPS API KEY',
      primaryColor: '#0a2d5e',
      // Example: #ECC94B -> hash(#) + 6 digits (7 characters)
      dangerColor: '#E53E3E',
      // Color used for hotjob bagde -> Default: #E53E3E
      language: 'nl',
      // Dutch by default
      showLocationSearch: true,
      //True by default
      showRangeSelect: true,
      //True by default
      segmentLimit: 10,
      // Segment limit to be displayed before “Show more” -> 5 by default
      segmentListPosition: 'right',
      // Segment list filters position -> Options -> 'left' / 'right'
      showSegmentList: true,
      // Segment list filters visibility -> Default: true
      showCreateAlert: false,
      // Create alert card visibility -> Default: true
      el: '#jobs'
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    const dismissButtons = document.querySelectorAll('.js-translation-notice-dismiss');
    dismissButtons.forEach(button => {
      button.addEventListener('click', () => {
        const notice = button.closest('.editor-notice');

        if (notice) {
          notice.classList.add('is-hidden');
        }
      });
    });
  });
})();

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	!function() {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = function(result, chunkIds, fn, priority) {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var chunkIds = deferred[i][0];
/******/ 				var fn = deferred[i][1];
/******/ 				var priority = deferred[i][2];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every(function(key) { return __webpack_require__.O[key](chunkIds[j]); })) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	!function() {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = function(module) {
/******/ 			var getter = module && module.__esModule ?
/******/ 				function() { return module['default']; } :
/******/ 				function() { return module; };
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	!function() {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = function(exports, definition) {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	!function() {
/******/ 		__webpack_require__.o = function(obj, prop) { return Object.prototype.hasOwnProperty.call(obj, prop); }
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	!function() {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = function(exports) {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	}();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	!function() {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"Resources/Private/Fusion/Main.js": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = function(chunkId) { return installedChunks[chunkId] === 0; };
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = function(parentChunkLoadingFunction, data) {
/******/ 			var chunkIds = data[0];
/******/ 			var moreModules = data[1];
/******/ 			var runtime = data[2];
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some(function(id) { return installedChunks[id] !== 0; })) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = self["webpackChunk"] = self["webpackChunk"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	}();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["vendor"], function() { return __webpack_require__("./Resources/Private/Fusion/Main.js"); })
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=Main.js.map