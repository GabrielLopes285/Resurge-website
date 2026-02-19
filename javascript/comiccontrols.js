document.addEventListener('DOMContentLoaded', function() {
    const comic = document.getElementById('comicpage');


    window.onload = function(){
    let page = document.cookie;
        if (page.includes("page=")){
            page = document.cookie.split("=")[1];
            comic.src = "./assets/Pages/"+page;
        } else {
            var date=new Date();
            date.setTime(date.getTime() + (30 * 24 * 60 * 60 * 1000));
            document.cookie = "page="+"1.png"+"; expires="+date.toUTCString()+"path=/";
        }
    }

    $('#first').click(function() {
        $.ajax({
            type: "POST",
            url: "./php/getfirst.php",
            cache: false,
            dataType: "text",
            success: function(data){
                comic.src = "./assets/Pages/"+data;
                var date=new Date();
                date.setTime(date.getTime() + (30 * 24 * 60 * 60 * 1000));
                document.cookie = "page="+data+"; expires="+date.toUTCString()+"path=/"; 
            }
        });
    });

    $('#prev').click(function() {
        $.ajax({
            type: "POST",
            url: "./php/getprev.php",
            data:{imgdata: document.cookie.split("=")[1]},
            cache: false,
            dataType: "text",
            success: function(data){
                comic.src = "./assets/Pages/"+data;
                var date=new Date();
                date.setTime(date.getTime() + (30 * 24 * 60 * 60 * 1000));
                document.cookie = "page="+data+"; expires="+date.toUTCString()+"path=/"; 
            }
        });
    });

    $('#next').click(function() {
        $.ajax({
            type: "POST",
            url: "./php/getnext.php",
            data:{imgdata: document.cookie.split("=")[1]},
            cache: false,
            dataType: "text",
            success: function(data){
                comic.src = "./assets/Pages/"+data;
                var date=new Date();
                date.setTime(date.getTime() + (30 * 24 * 60 * 60 * 1000));
                document.cookie = "page="+data+"; expires="+date.toUTCString()+"path=/"; 
            }
        });
    });

    $('#last').click(function() {
        $.ajax({
            type: "POST",
            url: "./php/getlast.php",
            cache: false,
            dataType: "text",
            success: function(data){
                comic.src = "./assets/Pages/"+data;
                var date=new Date();
                date.setTime(date.getTime() + (30 * 24 * 60 * 60 * 1000));
                document.cookie = "page="+data+"; expires="+date.toUTCString()+"path=/"; 
            }
        });
    });



});