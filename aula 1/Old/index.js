     console.log("Ola, Mundo!");
     document.write("<p>Manipulando o DOM!</p>");

     document.getElementById('botao').onclick = function(){
           alert('Olá, Mundo! O script externo funcionou!');
           console.log('testando a função');
     }