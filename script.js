$(document).ready(function (){
    
    /*
    $('#mobile-btn').on('click', function(){
        $('#mobile-menu').toggleClass('active');
        let icon = $('#mobile-btn').find('i');
        icon.toggleClass('fa-bars fa-xmark'); // alterna barra ↔ X
    });
    
    const sections = $('section');
    const navItems = $('.nav-item');
    */

    $(window).on('scroll', function (){
        const header = $('header');
        const scrollPosition = $(window).scrollTop() - header.outerHeight();

        let activeSectionIndex = 0;

        if (scrollPosition <= 0){
            header.css('box-shadow', 'none');
        }else{
            header.css('box-shadow', '8px 4px 8px rgba(0, 0, 0, 0.1)');
        }

        /*
        sections.each(function(i){
            const section = $(this);
            const sectionTop = section.offset().top - 96;
            const sectionBottom = sectionTop + section.outerHeight();

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom){
                activeSectionIndex = i;
                return false; //pra sair do loop
            }
        });
        */

        // Remove o id de todos
        navItems.removeAttr('id');

        // Adiciona o id active para o item atual
        $(navItems[activeSectionIndex]).attr('id', 'active');
        
    });
    

    //Animações para vir pela esquerda suavemente
    ScrollReveal().reveal('.home-cta', {
        origin: 'left', 
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.dishes', {
        origin: 'left',   //vindo pela esuqerda
        duration: 2000,   //velocidade, maior = mais lento
        distance: '20%'
    });

    ScrollReveal().reveal('.testimonials-content', {
        origin: 'right',  //vindo pela direita
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.testimonials-image', {
        origin: 'left',  //vindo pela direita
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('#faq', {
        origin: 'left',  
        duration: 2000,
        distance: '20%'
    });
    
});



