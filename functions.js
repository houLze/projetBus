$(function(){
    let confirmBtn = 0;

    $('.siege').on('click', function(){
        let siegeSelected = $(this);
        $('button').show();
    
        if($(siegeSelected).hasClass('reserve')){
            $(siegeSelected).removeClass('reserve');
            $('button').hide();

            confirmBtn--;
            $('span').text(confirmBtn);

        }
        $('button').off('click').on('click', function(){
            $(siegeSelected).addClass('reserve');
        
            $('button').hide();
        
            confirmBtn++;
            $('span').text(confirmBtn);
        });

        setTimeout(() => {
            if($('.reserve').length === 12){
                $('#showMsg').animate({
                    fontSize: '1.5rem'
                }, 2000).html('Le bus Bruxelles - Paris est complet. <br>Merci de réserver le prochain bus pour Paris')
                        .css({
                            color: 'green'
                        });
            }
        }, 1500);
        
    });
})