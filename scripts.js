/*
logica de programação 
     -Falar a lingua do computador 
algoritimo
    -Receita de bolo. Os passos na sequencia ceterta

JavaScript
    -Variaveis - pedacinho na meoria do computador 
     que vc pode guardar o que voce quiser 
    -Funcoes
        pedacinho de codigo que so e chamado so executa quando eu chamo/clico
    -Como se comunicar co o HTML
       Manipular a DOM
    console.log() mostra o que eu queiser na tela
[x] Saber quando o botão foi clicado
[x] Pear o texto que o usuario digitou
[x] Mando para o servidor traduzir
[x] Receber a resposta do servidor (Tradução) 
[x] Coloco o texto na tela
[x] Escolher idioma


Fase 2 
[] Saber quando o botão de microfone foi clicado
[] IA - Detectar a voz e pegar transcrição
[]  Traduzir o que foi falado

*/





// JavaScript - scripts
// HTML - document    
//queryselector  serve para chamar alguem no HTML                                                
//value=valor -  o texto que tem ele , que o usuario digitou

//ate aqui padrão =  https://api.mymemory.translated.net/get?q=
//Traduzir = Hello World!
// Hello World!  
// idioma = &langpair=pt-BR|en
//fetch = ferramenta do JavaScript para entrar contato com servidor
//await (espere) - obrigatorio usar com o async , 1 em let , e 1 em outro let
//(async e await)
//json ( formato mais bnt , mais amigavel)

// pegando o texto dentro do 'text area'

let areaTraducao = document.querySelector('.traducao')
let inputTexto = document.querySelector('.input-texto')
let idioma = document.querySelector('.idioma')


console.log(areaTraducao)
async function traduzir() {
    
//endereço do servidor com o texto que uero traduzir
let endereco = 'https://api.mymemory.translated.net/get?q=' 
+ inputTexto.value
+ '&langpair=pt-BR|'
+ idioma.value


// resposta do servirdor
    let resposta = await fetch(endereco)
    


// converto a resposta para um formato mais bonito amigavel e facil de ver 
    let dados = await resposta.json()

areaTraducao.innerText = dados.responseData.translatedText
    
} 

function ouvirVoz(){
    //ferramenta de transcrição de audio
   let voz = window.webkitSpeechRecognition

//  Deixando ela pronta para uso 
   let reconhecimentoVoz = new voz() 
   
// configurando a ferramenta
   reconhecimentoVoz.lang = "pt-BR"

// Me avise quando terminou de ouvir / transcrever
   reconhecimentoVoz.onresult = (evento) => {
       let textoTranscricao = evento.results[0][0].transcript

       inputTexto.value = textoTranscricao

  
    console.log(textoTranscricao)
  

    traduzir(textoTranscricao)
}



   reconhecimentoVoz.start()
   
}


    //cliquei no botão -- chama a função --> monto endereço -->
// --> chamo o servido --> peço para esperar --> servidor resposnde



// escrevo function 2) dou um nome 3) coloco parenteses 4) bigodinhos

document.querySelector('button').addEventListener('click', traduzir)

