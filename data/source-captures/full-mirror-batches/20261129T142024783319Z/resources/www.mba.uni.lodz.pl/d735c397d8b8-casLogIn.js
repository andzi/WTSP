if ($('a.form-login-submit-link').length && $('form#form_login').length) {
    $('a.form-login-submit-link').on('click', function(){
        $('form#form_login input[type="submit"]').click();
    });
}

var logoutLink = $('#main_menu_logout_link');
if (logoutLink.length && logoutLink.attr('href') == '?logout')
    logoutLink.attr('href', getLogoutUrl());

function getLogoutUrl() {
    return typeof(logoutUrl) != "undefined" ? logoutUrl : getDefaultLogoutUrl();
}

function getDefaultLogoutUrl() {
    return window.top.location.origin + window.top.location.pathname + (window.top.location.search ? window.top.location.search + '&logout' : '?logout');
}