(function () {
    'use strict';
    document.addEventListener('click', function (event) {
        var launcher = event.target.closest('.chatai-widget-launcher');
        if (!launcher) { return; }
        var id = launcher.getAttribute('data-widget-id');
        var button = document.getElementById('chatai-widget-btn-' + id);
        var panel = document.getElementById('chatai-panel-' + id);
        if (button) {
            if (!panel || window.getComputedStyle(panel).display === 'none') { button.click(); }
            button.focus();
        } else {
            // Do not pretend that a blocked/paused/failed embed opened.
            launcher.textContent = 'Chat unavailable. Please refresh or contact this website.';
        }
    });
})();