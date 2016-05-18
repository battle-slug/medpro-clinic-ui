$(document).ready(function() {
    $('.selectbox .sb-current').click(function() {
        var items = $(this).parent().children('.sb-items');
        if (items.hasClass('sb-close')) {
            items.removeClass('sb-close');
        } else {
            items.addClass('sb-close');
        }
    });
    
    $('.selectbox .sb-submenu').click(function() {
        if ($(this).hasClass('sb-close')) {
            $(this).addClass('sb-open').removeClass('sb-close');
        } else {
            $(this).addClass('sb-close').removeClass('sb-open');
        }
    });
    
    $('.sb-submenu-items').click(function(e) {
        e.stopPropagation();
    });
    
    $('.sb-submenu-item').click(function(e) {
        e.stopPropagation();
        var text1 = $(this).closest('.sb-submenu').clone().children().remove().end().text().trim();
        var text2 = $(this).text().trim();
        var value = $(this).data('value');
        var title = text1 + ', ' + text2;

        var sb = $(this).closest('.selectbox');

        $(sb).find('.sb-current').text(title);
        $(sb).find('input').val(value);
        $(sb).find('.sb-items').addClass("sb-close");
    });

    $('.sb-item').click(function() {
        var value = $(this).data('value');
        var title = $(this).text();
        
        var sb = $(this).closest('.selectbox');
        
        $(sb).find('.sb-current').text(title);
        $(sb).find('input').val(value);
        $(sb).find('.sb-items').addClass("sb-close");
    });

    $(document).on('click', function (e) {
        if ($(e.target).closest(".selectbox").length === 0) {
            $(".selectbox .sb-items").addClass('sb-close');
        }
    });

    $.each($('.selectbox'), function(key, el) {
        var value = $(el).find('input').val();
		var width = $(el).find('.sb-current').innerWidth();
		var pl = $(el).find('.sb-current').css('padding-left');
		var pr = $(el).find('.sb-current').css('padding-right');
		width = width  - parseInt(pl) - parseInt(pr);

		console.log(width);
		$(el).find('.sb-items').innerWidth(width);
		$(el).find('.sb-submenu-items').innerWidth(width);
        if (value != '') {
            $(el).find('.sb-item[data-value="' + value + '"], .sb-submenu-item[data-value="' + value + '"]').first().click();
        }
    });
});
