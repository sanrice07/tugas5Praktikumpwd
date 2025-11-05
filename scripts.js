$(document).ready(function () {
    var input = $('#pw');
    var button = $('#btn');

    button.click(function () {
        if (input.attr('type') === 'password') {
            input.attr('type', 'text');
            button.text('🙈'); 
        } else {
            input.attr('type', 'password');
            button.text('👁️'); 
        }
    });
});
