alert("Boas vindas ao jogo do número secreto");
const numeroMaximo = 100;
let numeroScreto = parseInt(Math.random() * numeroMaximo + 1);
console.log(numeroScreto);
let chute;
let numeroTentativa = 1;

while(chute != numeroScreto){
   chute =  prompt(`Escolha um número secreto entre 1 e ${numeroMaximo}:`);
    if(chute == numeroScreto) {
       break;
    }else {
        if(chute > numeroScreto){
            alert(`O número secreto é menor que ${chute}`);
        }else {
            alert(`O número secreto é maior que ${chute}`);
        }
        numeroTentativa++;
    }
}

let palavraTentativa = numeroTentativa > 1 ? "tentativas" : "tentativa"

 alert(`Isso ai você descobriu o número secreto ${numeroScreto} com ${numeroTentativa} ${palavraTentativa}`);