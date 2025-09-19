import * as readline from 'readline';
import Bhaskara from './bhaskara';
import Soma from './soma';
import Subtracao from './subtracao';
import Divisao from './divisao';
import Multiplicacao from './multiplicacao';
import Mensagem from './mensagem';

let mensagens = new Mensagem();

let iniciar = () => {
    let leitor = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    console.log(mensagens.mensagem()); // mostra o menu

    leitor.question('Digite os números seguidos da operação desejada:\n', (valor) => {
        let instrucoes = valor.split(' ');

        let operacao = instrucoes[instrucoes.length - 1].toLowerCase();

        console.log(`Estas foram suas instruções: ${instrucoes}\n`);

        switch (operacao) {
            case 'soma': {
                let numero1 = Number(instrucoes[0]);
                let numero2 = Number(instrucoes[1]);
                let soma = new Soma();
                console.log(`Resultado: ${soma.calcular(numero1, numero2)}`);
                break;
            }

            case 'subtracao': {
                let numero1 = Number(instrucoes[0]);
                let numero2 = Number(instrucoes[1]);
                let sub = new Subtracao();
                console.log(`Resultado: ${sub.calcular(numero1, numero2)}`);
                break;
            }

            case 'multiplicacao': {
                let numero1 = Number(instrucoes[0]);
                let numero2 = Number(instrucoes[1]);
                let mult = new Multiplicacao();
                console.log(`Resultado: ${mult.calcular(numero1, numero2)}`);
                break;
            }

            case 'divisao': {
                let numero1 = Number(instrucoes[0]);
                let numero2 = Number(instrucoes[1]);
                let div = new Divisao();
                console.log(`Resultado: ${div.calcular(numero1, numero2)}`);
                break;
            }

            case 'bhaskara': {
                if (instrucoes.length < 4) {
                    console.log("Para Bhaskara, digite: a b c bhaskara");
                } else {
                    let a = Number(instrucoes[0]);
                    let b = Number(instrucoes[1]);
                    let c = Number(instrucoes[2]);
                    let bh = new Bhaskara();
                    console.log(bh.equacao(a, b, c));
                }
                break;
            }

            case 'sair': {
                console.log("Encerrando...");
                leitor.close();
                break;
            }

            default:
                console.log("Operação inválida.");
        }
    });
};

iniciar();
