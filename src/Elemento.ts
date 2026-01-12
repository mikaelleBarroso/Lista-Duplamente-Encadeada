export class Elemento {
    public valor: number
    public proximo: Elemento | null
    public anterior: Elemento | null

    constructor(valor: number){
        this.valor = valor
        this.proximo = null
        this.anterior = null
    }
}