function night1() {

    function dusk111() {
        $('.sun').animate({
            left: '25%',
            top: '90%',

        });
    }
    setTimeout(dusk111, 1000);

    function dusk11() {
        $('.sun1').animate({
            left: '-5%',
            top: '10%',

        });
    }
    setTimeout(dusk11, 1000);


    $('.mtn-1, .mtn-2').css({
        'background-color': '#063813',
        'transition': 'background-color 1s'
    });
    const root = document.documentElement;

    root.style.setProperty('--sky-top', '#27156e');
    root.style.setProperty('--sky-bottom', '#5e71ff');




}

function day1() {

    $('.sun').animate({
        top: '0.5%',
        left: '3%',

    });





    function dusk1111() {
        $('.sun1').animate({
            left: '100%',
            top: '10%',

        });
    }
    setTimeout(dusk1111, 1000);
    const root = document.documentElement;

    root.style.setProperty('--sky-top', '#4484f2');
    root.style.setProperty('--sky-bottom', '#5efff7');



    function i6() {
        $('.simple-cloud3').animate({
            left: '480px',
            transition: '2s'
        });
    }

    setTimeout(i6, 5000);

    $('.mtn-1, .mtn-2').css({
        'background-color': '#1f9940',
        transition: '1s'

    });
}


function sunset1() {

    $('.sun').animate({
        top: '45%',
        left: '20%',

    });

    const root = document.documentElement;

    root.style.setProperty('--sky-top', '#f2cf44');
    root.style.setProperty('--sky-bottom', '#fe6e5b');


    $('.mtn-1, .mtn-2').css({
        'background-color': '#189138',
        'transition': 'background-color 1s'
    });
}

function i5() {
    $('.simple-cloud3').animate({
        left: '140px',
        transition: '2s'
    });
}

setTimeout(i5, 1000);



function i6() {
    $('.simple-cloud3').animate({
        left: '100px',
        transition: '2s'
    });
}

setTimeout(i6, 2000);







