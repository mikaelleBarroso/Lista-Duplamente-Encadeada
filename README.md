# 📚 Lista Duplamente Encadeada em TypeScript

Este projeto apresenta a implementação de uma **Lista Duplamente Encadeada**, desenvolvida como atividade da disciplina de **Estrutura de Dados**, sob orientação do professor **Jivago**.

A implementação segue o modelo estudado em sala de aula, utilizando nós (elementos) com referências para o próximo e o anterior, sem o uso de estruturas prontas como `Array`.

---

## 🧠 Estrutura da Implementação

A solução é composta por duas classes principais:

### 🔹 Classe `Elemento`
Representa cada nó da lista, contendo:
- `valor`: dado armazenado
- `proximo`: referência para o próximo elemento
- `anterior`: referência para o elemento anterior

### 🔹 Classe `ListaDuplamenteEncadeada`
Responsável pelo controle da lista, contendo:
- Referência para o início da lista
- Referência para o fim da lista
- Controle da quantidade de elementos

---

## ✔️ Operações Implementadas

- Verificar se a lista está vazia  
- Inserir elemento no início  
- Inserir elemento no final  
- Remover elemento do início  
- Remover elemento do final  
- Exibir elementos do início para o fim  
- Exibir elementos do fim para o início  
- Retornar a quantidade de elementos da lista  

---

## 🧪 Exemplos de Testes

Os testes da classe estão implementados no arquivo `index.ts`.

### Exemplo:

```ts
let lista: ListaDuplamenteEncadeada = new ListaDuplamenteEncadeada()

lista.adicionarNoInicio(10)
lista.adicionarNoFinal(20)
lista.adicionarNoFinal(30)
lista.adicionarNoInicio(5)

lista.exibirInicioFim()
lista.exibirFimInicio()

console.log("Removido do início:", lista.removerDoInicio())
console.log("Removido do final:", lista.removerDoFinal())

console.log("Tamanho da lista:", lista.tamanho())