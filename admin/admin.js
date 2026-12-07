/**
 * ChatAgentix Widget — admin settings UI.
 *
 * Powers the settings screen: tabbed navigation, the WordPress color pickers
 * (with a live preview), copy-to-clipboard snippet buttons, and the
 * "Test Widget Connection" AJAX check.
 */
(function ($) {
    'use strict';

    $(function () {
        var strings = (window.chataiAdmin && chataiAdmin.strings) || {};

        // --- WordPress color pickers (with live preview) ---
        if ($.fn.wpColorPicker) {
            $('.color-picker').wpColorPicker({
                change: function () { window.setTimeout(updatePreview, 50); },
                clear: function () { window.setTimeout(updatePreview, 50); }
            });
        }

        // --- Tabbed navigation ---
        $('.chatai-tab-nav .tab-link').on('click', function (e) {
            e.preventDefault();
            var target = $(this).attr('href');
            $('.chatai-tab-nav .tab-link').removeClass('active');
            $(this).addClass('active');
            $('.chatai-tabs .tab-content').removeClass('active');
            $(target).addClass('active');
        });

        // --- Copy-to-clipboard snippet buttons ---
        $('.copy-shortcode, .copy-php').on('click', function () {
            var $btn = $(this);
            var text = $btn.siblings('code').first().text();
            copyText(text).then(function () {
                var original = $btn.data('label') || $btn.text();
                $btn.data('label', original);
                $btn.text(strings.copied || 'Copied!');
                window.setTimeout(function () { $btn.text(original); }, 1500);
            });
        });

        // --- Test widget connection ---
        $('#chatai-test-connection').on('click', function () {
            var $btn = $(this);
            var $result = $('#chatai-test-result');
            var widgetId = $('#widget_id').val();

            $btn.prop('disabled', true);
            $result.removeClass('is-success is-error').text(strings.testing || 'Testing...');

            $.post(chataiAdmin.ajaxUrl, {
                action: 'chatai_test_api',
                nonce: chataiAdmin.nonce,
                widget_id: widgetId
            }).done(function (response) {
                if (response && response.success) {
                    $result.addClass('is-success').text(response.data || strings.success || 'Connection successful!');
                } else {
                    $result.addClass('is-error').text((response && response.data) || strings.error || 'Connection failed.');
                }
            }).fail(function () {
                $result.addClass('is-error').text(strings.error || 'Connection failed.');
            }).always(function () {
                $btn.prop('disabled', false);
            });
        });

        // --- Live appearance preview ---
        $('#position').on('change', updatePreview);
        updatePreview();

        function updatePreview() {
            var $preview = $('#widget-preview');
            if (!$preview.length) { return; }
            var primary = $('#primary_color').val() || '#6366f1';
            var secondary = $('#secondary_color').val() || '#8b5cf6';
            var position = $('#position').val() || 'bottom-right';
            $preview
                .attr('data-position', position)
                .attr('data-primary', primary)
                .attr('data-secondary', secondary);
            $preview.find('.demo-button').css('background', 'linear-gradient(135deg, ' + primary + ', ' + secondary + ')');
        }

        function copyText(text) {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                return navigator.clipboard.writeText(text);
            }
            // Fallback for browsers without the async clipboard API.
            return new Promise(function (resolve) {
                var $temp = $('<textarea>').val(text).css({ position: 'fixed', top: '-1000px' }).appendTo('body');
                $temp.get(0).select();
                try { document.execCommand('copy'); } catch (err) { /* no-op */ }
                $temp.remove();
                resolve();
            });
        }
    });
})(jQuery);
