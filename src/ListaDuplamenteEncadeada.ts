import { Elemento } from "./Elemento"

export class ListaDuplamenteEncadeada {
    private inicio: Elemento | null
    private fim: Elemento | null
    private quantidade: number

    constructor(){
        this.inicio = null
        this.fim = null
        this.quantidade = 0
    }

    estaVazia(): boolean {
        return this.quantidade === 0
    }

    adicionarNoInicio(valor: number){
        let novo: Elemento = new Elemento(valor)

        if(this.estaVazia()){
            this.inicio = novo
            this.fim = novo
        } else {
            novo.proximo = this.inicio
            this.inicio!.anterior = novo
            this.inicio = novo
        }

        this.quantidade++
    }

    adicionarNoFinal(valor: number){
        let novo: Elemento = new Elemento(valor)

        if(this.estaVazia()){
            this.inicio = novo
            this.fim = novo
        } else {
            novo.anterior = this.fim
            this.fim!.proximo = novo
            this.fim = novo
        }

        this.quantidade++
    }

    removerDoInicio(): number | null {
        if(this.estaVazia()){
            return null
        }

        let valor = this.inicio!.valor

        if(this.quantidade === 1){
            this.inicio = null
            this.fim = null
        } else {
            this.inicio = this.inicio!.proximo
            this.inicio!.anterior = null
        }

        this.quantidade--
        return valor
    }

    removerDoFinal(): number | null {
        if(this.estaVazia()){
            return null
        }

        let valor = this.fim!.valor

        if(this.quantidade === 1){
            this.inicio = null
            this.fim = null
        } else {
            this.fim = this.fim!.anterior
            this.fim!.proximo = null
        }

        this.quantidade--
        return valor
    }

    exibirInicioFim(){
        let aux: Elemento | null = this.inicio
        while(aux != null){
            console.log(aux.valor)
            aux = aux.proximo
        }
    }

    exibirFimInicio(){
        let aux: Elemento | null = this.fim
        while(aux != null){
            console.log(aux.valor)
            aux = aux.anterior
        }
    }

    tamanho(): number {
        return this.quantidade
    }
}