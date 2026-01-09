$(document).ready(function() {
    $('.ico-bars').click(function(){
        $('.ico-bars').toggleClass('fa-xmark');
        $('.nav-menu ul').slideToggle();
    });
    $(window).resize(function(){
        if($(document).width()<=991){
            $('.nav-menu ul').hide();
        }
        if($(document).width()>991){
            $('.nav-menu ul').show();
        }
    });
});



const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(header => {
      header.addEventListener('click', () => {
        const item = header.parentElement;
        item.classList.toggle('active');
      });
    });
