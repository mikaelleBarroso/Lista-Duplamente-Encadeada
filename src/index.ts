//TESTE
import { ListaDuplamenteEncadeada } from "./ListaDuplamenteEncadeada"

let lista: ListaDuplamenteEncadeada = new ListaDuplamenteEncadeada()

lista.adicionarNoInicio(10)
lista.adicionarNoFinal(20)
lista.adicionarNoFinal(30)
lista.adicionarNoInicio(5)

console.log("Exibindo do início para o fim:")
lista.exibirInicioFim()

console.log("Exibindo do fim para o início:")
lista.exibirFimInicio()

console.log("Removido do início:", lista.removerDoInicio())
console.log("Removido do final:", lista.removerDoFinal())

console.log("Tamanho da lista:", lista.tamanho())