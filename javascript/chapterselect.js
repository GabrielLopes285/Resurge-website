document.addEventListener('DOMContentLoaded', function() {

    var date=new Date();
    date.setTime(date.getTime() + (30 * 24 * 60 * 60 * 1000));

    $('#ch1').click(function() {
        document.cookie = "page="+"1.png"+"; expires="+date.toUTCString()+"path=/"; 
    });

    $('#ch2').click(function() {
        document.cookie = "page="+"3.png"+"; expires="+date.toUTCString()+"path=/"; 
    });

    $('#ch3').click(function() {
        document.cookie = "page="+"5.png"+"; expires="+date.toUTCString()+"path=/"; 
    });
});