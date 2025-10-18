const botao = document.getElementById('btnMenu')
const menu = document.getElementById('Menu')

    botao.addEventListener('click', function(){
        menu.classList.toggle('ativo')
    })

    window.addEventListener('click', function (event){
        if(!event.target.matches('.button-nav')){
          // como adicionou a ! no cod acima  pode apagar o comenario economiza codigo  
        //     console.log('Clicou no botao')
        // }else{
            menu.classList.remove('ativo')
        }
    })