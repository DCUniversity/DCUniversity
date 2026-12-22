# Média da lista

Escreva um programa que tenha a lista `[8, 6, 7, 3]`, calcule a soma e a média dos itens com `for` e `len()`, e mostre as duas.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem duas linhas: a soma e a média.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Soma: 24
Média: 6.0
```

## Começo

Some os itens com for, calcule a média com len() e mostre as duas.

## Verificações

- usa `for`
- usa `len()`

# O maior da lista

Escreva um programa que leia cinco números inteiros, um por linha, guarde-os em uma lista e mostre o maior. Não use `max()`: escreva o padrão do maior com `for`.

## Entrada

A entrada tem cinco linhas, cada uma com um número inteiro (podem ser negativos).

## Saída

A saída é uma única linha, com o maior número.

## Exemplos

### Exemplo 1

**Entrada:**

```text
3
9
-1
9
4
```

**Saída:**

```text
9
```

### Exemplo 2

**Entrada:**

```text
-5
-2
-8
-3
-9
```

**Saída:**

```text
-2
```

O segundo exemplo só funciona se o maior começar no primeiro item, e não em 0.

## Começo

Leia os cinco números com input(), sem mensagem dentro dos parênteses, guarde-os em uma lista e encontre o maior com for, sem max().

## Testes

### Teste 1

**Entrada:**

```text
0
0
0
0
0
```

**Saída:**

```text
0
```

### Teste 2

**Entrada:**

```text
1
2
3
4
100
```

**Saída:**

```text
100
```

### Teste 3

**Entrada:**

```text
100
1
2
3
4
```

**Saída:**

```text
100
```

## Verificações

- usa `for`
- não usa `max()`

# Onde está o valor?

Escreva um programa que tenha a lista `["pão", "leite", "café", "leite"]` e leia um produto. Se o produto estiver na lista, mostre a posição da última vez em que aparece, a partir de 0. Se não estiver, mostre "Não encontrado".

## Entrada

A entrada tem uma linha, com um produto.

## Saída

A saída é uma única linha, com o número da posição ou "Não encontrado".

## Exemplos

### Exemplo 1

**Entrada:** café

**Saída:**

```text
2
```

### Exemplo 2

**Entrada:** leite

**Saída:**

```text
3
```

### Exemplo 3

**Entrada:** chá

**Saída:**

```text
Não encontrado
```

A posição começa em `-1`. Se continuar `-1` no fim, o produto não foi encontrado.

## Começo

Leia o produto com input(), sem mensagem dentro dos parênteses, e procure a última posição dele na lista.

## Testes

### Teste 1

**Entrada:** pão

**Saída:**

```text
0
```

### Teste 2

**Entrada:** Leite

**Saída:**

```text
Não encontrado
```

# Notas aprovadas

Escreva um programa que tenha a lista `[7.5, 4, 9, 5.5, 6, 3]`. Com um `for`, monte uma lista nova só com as notas de 6 ou mais, e mostre quantas são e a lista nova.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem duas linhas: a quantidade e a lista.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
3
[7.5, 9, 6]
```

## Começo

Monte a lista nova com for e mostre quantas notas ela tem e a lista.

## Verificações

- usa `for`

# Menor valor e sua posição

Escreva um programa que tenha a lista `[14, 8, 21, 8, 30]` e mostre o menor valor e o dia dele, contando a partir de 1. Se o menor aparecer mais de uma vez, mostre a primeira.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída é uma única linha.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Menor: 8 no dia 2
```

Para ficar com a **primeira** vez, use `<` na comparação. Com `<=`, o programa ficaria com a última.

## Começo

Passe pela lista com for, guarde o menor valor e o dia dele, e mostre os dois.

## Verificações

- usa `for`

# Mini-projeto: Gastos da semana

Escreva um programa que analise os gastos de uma semana. O código tem a lista `[25.5, 40, 12.5, 60, 8, 33, 45]`, um valor para cada dia, de 1 a 7. A pessoa digita um limite diário. O programa mostra o total, a média, o maior gasto e o dia dele, o menor gasto e o dia dele, quantos dias passaram do limite e a lista com os números desses dias.

## Entrada

A entrada tem uma linha, com o limite diário (um número que pode ter ponto decimal). Os programas deste exercício leem com `input()` sem mensagem.

## Saída

A saída tem as seis linhas descritas nos exemplos. Os dias que passaram do limite são os dias com gasto **maior** que o limite.

## Exemplos

### Exemplo 1

**Entrada:** 30

**Saída:**

```text
Total: 224.0
Média: 32.0
Maior gasto: 60 no dia 4
Menor gasto: 8 no dia 5
Dias acima do limite: 4
Dias: [2, 4, 6, 7]
```

### Exemplo 2

**Entrada:** 100

**Saída:**

```text
Total: 224.0
Média: 32.0
Maior gasto: 60 no dia 4
Menor gasto: 8 no dia 5
Dias acima do limite: 0
Dias: []
```

## Requisitos

1. A lista fica no começo do programa, uma única vez, e o limite é lido com `input()` e convertido com `float()`.
2. O total é calculado com um acumulador, e a média usa `len()`.
3. O maior e o menor começam no primeiro item, e o dia é a posição mais 1.
4. A lista dos dias que passaram do limite é montada com `append()`, e a contagem vem de `len()` dessa lista.
5. O programa funciona se um dia for acrescentado à lista, sem mudar o resto do código.
6. O código tem comentários que explicam cada parte.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- A saída é igual ao exemplo, linha por linha.
- Um limite igual a um gasto não conta esse dia (a regra é "maior que").
- O maior e o menor continuam certos se os valores forem negativos ou todos iguais.
- Nada que ainda não foi ensinado foi usado (nada de `sum`, `max` nem `min`).
