# Contagem de 1 a 5

Escreva um programa que mostre os números de 1 a 5, um por linha. Use `for` e `range`.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem cinco linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
1
2
3
4
5
```

O `range` termina antes do fim. Para chegar ao 5, o fim é 6.

## Começo

Mostre de 1 a 5 com for e range.

## Verificações

- usa `for`
- usa `range()`

# Até o número digitado

Escreva um programa que leia um número inteiro positivo n e mostre os números de 1 até n, um por linha.

## Entrada

A entrada tem uma linha, com um número inteiro maior que zero.

## Saída

A saída tem n linhas.

## Exemplos

### Exemplo 1

**Entrada:** 3

**Saída:**

```text
1
2
3
```

### Exemplo 2

**Entrada:** 1

**Saída:**

```text
1
```

## Começo

Leia n com input(), sem mensagem dentro dos parênteses, e mostre de 1 até n.

## Testes

### Teste 1

**Entrada:** 5

**Saída:**

```text
1
2
3
4
5
```

### Teste 2

**Entrada:** 2

**Saída:**

```text
1
2
```

# Os pares de 0 a 20

Escreva um programa que mostre os números pares de 0 a 20 (incluindo o 20), um por linha. Use `range` com três valores.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem onze linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
0
2
4
6
8
10
12
14
16
18
20
```

O fim do `range` é 21, para o 20 entrar.

## Começo

Mostre os pares de 0 a 20 com for e um range de três valores.

## Verificações

- usa `range()` com 3 valores

# Contagem regressiva

Escreva um programa que leia um número inteiro n (maior ou igual a 1) e mostre uma contagem regressiva de n até 1, uma linha por número. Na última linha, mostre "Fogo!". Use `range` com passo negativo.

## Entrada

A entrada tem uma linha, com um número inteiro maior ou igual a 1.

## Saída

A saída tem n linhas de números e a linha "Fogo!".

## Exemplos

### Exemplo 1

**Entrada:** 3

**Saída:**

```text
3
2
1
Fogo!
```

### Exemplo 2

**Entrada:** 1

**Saída:**

```text
1
Fogo!
```

## Começo

Leia n com input(), sem mensagem dentro dos parênteses, e conte de n até 1 com um range de passo negativo.

## Testes

### Teste 1

**Entrada:** 5

**Saída:**

```text
5
4
3
2
1
Fogo!
```

### Teste 2

**Entrada:** 2

**Saída:**

```text
2
1
Fogo!
```

## Verificações

- usa `range()` com 3 valores

# Posição de cada item

Escreva um programa que tenha a lista `["pão", "leite", "café"]` e mostre cada item com sua posição, começando em 1. Use `range(len(...))`.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem uma linha para cada item, no formato `posição item`.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
1 pão
2 leite
3 café
```

A posição mostrada é `i + 1`, e o item é `lista[i]`.

## Começo

Passe pelos índices da lista com range(len(...)) e mostre a posição e o item.

## Verificações

- usa `range()`
- usa `len()`

# Mini-projeto: Duplas de trabalho

Escreva um programa que forme duplas de trabalho. O código tem a lista `["Ana", "Bia", "Caio", "Davi", "Eva"]`. O programa forma as duplas na ordem da lista: o primeiro com o segundo, o terceiro com o quarto, e assim por diante. Se o número de nomes for ímpar, a última pessoa fica "sem dupla". Depois, o programa mostra a lista de trás para frente, com a posição de cada nome.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem as duplas numeradas e, em seguida, a lista invertida com as posições.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Dupla 1 - Ana e Bia
Dupla 2 - Caio e Davi
Eva sem dupla
5 Eva
4 Davi
3 Caio
2 Bia
1 Ana
```

## Requisitos

1. A lista fica no começo do programa, uma única vez.
2. As duplas são formadas com `for` e `range(0, len(...), 2)`.
3. O número da dupla vem da posição (`i // 2 + 1`), e não de um contador à parte.
4. Se a última pessoa não tem par, o programa mostra "sem dupla", com um `if`.
5. A lista invertida é mostrada com `range` e passo negativo, e cada linha tem a posição (a partir de 1) e o nome.
6. O programa funciona se um nome for acrescentado à lista, sem mudar o resto do código.
7. O código tem comentários que explicam cada parte.

## Antes de enviar

- O programa roda sem erro com a lista do exemplo.
- A saída é igual ao exemplo, linha por linha.
- Teste com 4 nomes, com 5 nomes e com 1 nome: nenhum dá `IndexError`.
- A primeira linha da lista invertida é a posição 5, e a última é a posição 1.
- Nada que ainda não foi ensinado foi usado (nada de f-strings nem de `sum`).
