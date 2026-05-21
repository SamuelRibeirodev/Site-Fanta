// crição de uma timeline do GSAP com animações sincrinizadas com o scroll

var tl = gsap.timeline({
    scrollTrigger: {
        trigger: '.two', 
        start: '0% 95%',
        end: '70% 50%',
        scrub: true,
        markers: true, //depuração 
    },
});

tl.to(
    '#fanta',
    {
        top: '120%', //move o elemento com id fanta para o 120% do topo
        left: '0%',
    },
    'orange'
); //nomeando esse trecho de animação 'orange' para sincronização

tl.to(
    '#laranja-cortada',
    {
        top: '160%', //move o elemento com id oramge-cut para 160% do topo
        left: '23%', //move o elemento para 23% da esquerda
    },
    'orange'
); //sincronizando com a animação nomeada 'orange'

tl.to(
    '#laranja',
    {
        width: '15%', //reduz a largura do elemento com id 'orange' para 15%
        top: '160%', // move o elemento para 160% do topo
        right: '10%', //move o elemento para 10% da direita
    },
    'orange'
); //sincronizando com a animação nomeada 'orange'

tl.to(
    '#folha',
    {
       rotate: '530deg', //rotaciona o elemento em 130 graus
        top: '110%', // move o elemento vom id 'leaf' para 110% do topo
        left: '70%', //move o elemento para 70% da esquerda
    },
    'orange'
); //sincronizando com a animação nomeada 'orange'

tl.to(
    '#folha2',
    {
       rotate: '530deg', //rotaciona o elemento em 130 graus
        top: '110%', // move o elemento vom id 'leaf2' para 110% do topo
        left: '0%', //move o elemento para 0% da esquerda
    },
    'orange'
); //sincronizando com a animação nomeada 'orange'

//criando outra timeline

var tl2 = gsap.timeline({
    scrollTrigger: {
        trigger: '.three', 
        start: '0% 95%',
        end: '20% 50%', // fim da animação (top daatela atinge 50% da altura quanto estiver 20% da seção .three)
        scrub: true,
        markers: true, //depuração 
    },
});

tl2.from(
    '.lemon1',
    {
       rotate: '-90deg', // inicia o elemento com classe 'lemon1' rotacionado 
        top: '110%', // inicia o elemento ligeiramente abaixo da tela (110%)
        left: '-100%', // inicia o elemento da tela, a esquerda (-100%) 
    },
    'ca'
); //nomeando este trecho de animação como 'ca' para sincronizaçao

tl2.from(
    '#cocacola',
    {
       rotate: '-90deg', // inicia o elemento com classe 'cocacola' rotacionado 
        top: '110%', // inicia o elemento ligeiramente abaixo da tela (110%)
        left: '-100%', // inicia o elemento da tela, a esquerda (-100%) 
    },
    'ca'
); //nomeando este trecho de animação como 'ca' para sincronizaçao

tl2.from(
    '.lemon2',
    {
       rotate: '90deg', // inicia o elemento com classe 'lemon2' rotacionado 
        top: '210%', // inicia o elemento ligeiramente abaixo da tela (110%)
        left: '100%', // inicia o elemento fora da tela, a direita (100%)
    },
    'ca'
); //nomeando este trecho de animação como 'ca' para sincronizaçao

tl2.from(
    '#pepsi',
    {
       rotate: '90deg', // inicia o elemento com classe 'lemon2' rotacionado 
        top: '210%', // inicia o elemento ligeiramente abaixo da tela (110%)
        left: '100%', // inicia o elemento fora da tela, a direita (100%)
    },
    'ca'
); //nomeando este trecho de animação como 'ca' para sincronizaçao

tl2.to(
    '#laranja-cortada',
    {
        width: '18%', // aumenta a largura do elemento co id 'orange-cut'
        top: '204%', //move o elemento  para 160% do topo
        left: '42%', //move o elemento para 42% da esquerda
    },
    'ca'
); //sincronizando com a animação nomeada 'orange'

tl2.to(
    '#fanta',
    {
        width: '35%', // aumenta a largura do elemento co id 'orange-cut'
        top: '210%', //move o elemento  para 160% do topo
        left: '33%', //move o elemento para 42% da esquerda
    },
    'ca'
); //sincronizando com a animação nomeada 'orange'