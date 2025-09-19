import { Equacao } from "./equacao";

export default class Bhaskara extends Equacao {
    public equacao(numeroA: number, numeroB: number, numeroC: number): string {
        let delta: number = numeroB ** 2 - 4 * numeroA * numeroC;

        if (delta < 0) {
            return "A equação não possui raízes reais.";
        }

        let r1: number = (-numeroB + Math.sqrt(delta)) / (2 * numeroA);
        let r2: number = (-numeroB - Math.sqrt(delta)) / (2 * numeroA);

        return `Suas raízes são: ${r1.toFixed(1)} e ${r2.toFixed(1)}`;
    }
}
