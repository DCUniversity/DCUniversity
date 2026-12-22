# Total do estoque

Escreva um programa com o dicionário `{"caneta": 10, "lápis": 4, "borracha": 7}`, que guarda quantas unidades há de cada produto. Some as quantidades com um `for` e mostre o total.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem uma linha, com o total.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
21
```

## Começo

Some as quantidades do dicionário com um for e mostre o total.

## Verificações

- usa `for`
- não usa `sum()`

# Aprovados e reprovados

Escreva um programa com o dicionário `{"Ana": 8, "Bia": 5, "Caio": 7, "Dan": 4}`. Percorra os pares com `items()` e mostre, para cada pessoa, o nome e "aprovado" se a nota for 6 ou mais, ou "reprovado" nos outros casos.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem uma linha por pessoa, na ordem do dicionário.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Ana aprovado
Bia reprovado
Caio aprovado
Dan reprovado
```

## Começo

Percorra os pares com items() e mostre o nome e a situação de cada pessoa.

## Verificações

- usa `.items()`

# Preço sem erro

Escreva um programa com o dicionário `{"pão": 1.5, "leite": 4.0, "ovos": 8.0}`, de preços. O programa lê o nome de um item e mostra o preço dele. Se o item não estiver no dicionário, mostra `0`. Use `get()`, sem `if`.

## Entrada

A entrada tem uma linha, com o nome do item. Leia com `input()`, com a mensagem `Item: `.

## Saída

A saída tem uma linha, com o preço ou `0`.

## Exemplos

### Exemplo 1

**Entrada:** leite

**Saída:**

```text
Item: leite
4.0
```

### Exemplo 2

**Entrada:** suco

**Saída:**

```text
Item: suco
0
```

## Começo

Leia o item com input("Item: ") e mostre o preço com get(), sem if.

## Testes

### Teste 1

**Entrada:** pão

**Saída:**

```text
Item: pão
1.5
```

### Teste 2

**Entrada:** Leite

**Saída:**

```text
Item: Leite
0
```

## Verificações

- usa `.get()`
- não usa `if`

# Quem é mais velho

Escreva um programa com o dicionário `{"Ana": 20, "Bia": 31, "Caio": 25}`, de idades. Ache a pessoa mais velha com o padrão do maior, guardando o nome e a idade, e mostre os dois na mesma linha.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem uma linha, com o nome e a idade.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Bia 31
```

## Começo

Percorra o dicionário com for, guardando o nome e a idade da pessoa mais velha, e mostre os dois.

## Verificações

- usa `for`
- não usa `max()`

# Mini-projeto: Estoque da loja

Escreva um programa que controle o estoque de uma papelaria. O código já começa com o dicionário `{"caneta": 12, "caderno": 3, "lápis": 20, "borracha": 4}`, de produto para quantidade. O programa mostra o estoque, o total de unidades e os produtos com menos de 5 unidades. Depois lê um produto e a quantidade vendida, atualiza o estoque e o mostra de novo.

## Entrada

A entrada tem duas linhas: o nome do produto vendido e a quantidade vendida, que é um número inteiro.

## Saída

A saída tem as linhas descritas nos requisitos, na ordem dos exemplos.

## Exemplos

### Exemplo 1

**Entrada:**

```text
lápis
5
```

**Saída:**

```text
Estoque:
caneta 12
caderno 3
lápis 20
borracha 4
Total de unidades: 39
Pouco estoque:
caderno
borracha
Produto vendido: lápis
Quantidade vendida: 5
Venda feita.
Estoque atualizado:
caneta 12
caderno 3
lápis 15
borracha 4
```

### Exemplo 2

**Entrada:**

```text
caderno
9
```

**Saída:**

```text
Estoque:
caneta 12
caderno 3
lápis 20
borracha 4
Total de unidades: 39
Pouco estoque:
caderno
borracha
Produto vendido: caderno
Quantidade vendida: 9
Estoque insuficiente.
Estoque atualizado:
caneta 12
caderno 3
lápis 20
borracha 4
```

### Exemplo 3

**Entrada:**

```text
suco
1
```

**Saída:**

```text
Estoque:
caneta 12
caderno 3
lápis 20
borracha 4
Total de unidades: 39
Pouco estoque:
caderno
borracha
Produto vendido: suco
Quantidade vendida: 1
Produto desconhecido.
Estoque atualizado:
caneta 12
caderno 3
lápis 20
borracha 4
```

## Requisitos

1. O estoque começa com os quatro produtos do enunciado, em um dicionário.
2. O estoque e o total de unidades são mostrados com um `for` sobre `items()`, e o total é um acumulador.
3. Os produtos com menos de 5 unidades são listados em outro `for`, na ordem do dicionário.
4. O produto e a quantidade vendida são lidos com `input()`, e a quantidade é convertida com `int()`.
5. Um produto que não está no estoque mostra "Produto desconhecido." e usa `get()`, sem `KeyError`.
6. Uma venda maior que o estoque mostra "Estoque insuficiente." e não muda nada.
7. Uma venda válida diminui a quantidade do produto no próprio dicionário e mostra "Venda feita."
8. O código tem comentários que explicam cada parte.

## Antes de enviar

- O programa roda sem erro com os três exemplos.
- A saída é igual aos exemplos, linha por linha.
- O produto desconhecido não aparece no estoque depois.
- Vender exatamente o que há no estoque é permitido e deixa 0.
- Nada que ainda não foi ensinado foi usado (nada de padrões de contagem com `get(..., 0) + 1`).
