# Mostrando cada item

Escreva um programa que tenha a lista `["Ana", "Bia", "Caio"]` e mostre cada nome em uma linha, com a frase "Olá, " e o nome. Use `for`.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem uma linha para cada nome.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Olá, Ana
Olá, Bia
Olá, Caio
```

## Começo

Passe pela lista de nomes com for e mostre a saudação de cada um.

## Verificações

- usa `for`

# Soma dos itens

Escreva um programa que tenha a lista `[12, 7, 30, 1]` e mostre a soma dos itens. Use `for` e um acumulador.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída é uma única linha, com a soma.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
50
```

Comece o acumulador em 0 **antes** do laço. Dentro do laço, ele não pode ser zerado.

## Começo

Some os itens da lista com for e um acumulador, e mostre a soma.

## Verificações

- usa `for`
- não usa `sum()`

# Contando os pares

Escreva um programa que leia cinco números inteiros, um por linha, e guarde-os em uma lista. Depois, com `for`, conte quantos são pares e mostre a contagem.

## Entrada

A entrada tem cinco linhas, cada uma com um número inteiro.

## Saída

A saída é uma única linha, com a contagem.

## Exemplos

### Exemplo 1

**Entrada:**

```text
1
2
3
4
6
```

**Saída:**

```text
3
```

### Exemplo 2

**Entrada:**

```text
1
3
5
7
9
```

**Saída:**

```text
0
```

Um número é par quando o resto da divisão por 2 é 0. Use `%`.

## Começo

Leia os cinco números com input(), sem mensagem dentro dos parênteses, guarde-os em uma lista e conte os pares com for.

## Testes

### Teste 1

**Entrada:**

```text
0
-2
-3
10
11
```

**Saída:**

```text
3
```

### Teste 2

**Entrada:**

```text
2
4
6
8
10
```

**Saída:**

```text
5
```

## Verificações

- usa `for`

# Só as notas altas

Escreva um programa que tenha a lista `[7.5, 4, 9, 5.5, 6]`. Com `for`, monte uma lista nova só com as notas que são 6 ou mais, usando `append()`, e mostre a lista nova.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída é a lista nova, em uma linha.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
[7.5, 9, 6]
```

A lista nova começa vazia, antes do laço.

## Começo

Passe pelas notas com for e acrescente à lista nova, com append(), as que são 6 ou mais.

## Verificações

- usa `for`
- usa `.append()`

# Duas versões

Escreva um programa que mostre cada item da lista `["a", "b", "c"]` duas vezes: primeiro com `for`, depois com `while` e um índice. A saída deve ter seis linhas.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem seis linhas: os três itens, e depois os três de novo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
a
b
c
a
b
c
```

No `while`, a condição é `i < len(lista)`. Se usar `<=`, o programa dá `IndexError`.

## Começo

Mostre os itens primeiro com for, depois com while e um índice.

## Verificações

- usa `for`
- usa `while`

# Mini-projeto: Conceitos da turma

Escreva um programa que mostre o conceito de cada nota de uma turma. O código tem a lista `[8.5, 6, 4.5, 9.5, 7, 3, 7.5]`. Para cada nota, o programa mostra a nota e o conceito, segundo estas faixas: A a partir de 8.5; B a partir de 7.5; C a partir de 6.0; D a partir de 4.5; abaixo disso, F. Depois, o programa escreve a mesma saída de novo, desta vez com `while` e um índice.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem 15 linhas: as 7 linhas com `for` e, depois de uma linha com `--`, as mesmas 7 linhas feitas com `while`.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
8.5 A
6 C
4.5 D
9.5 A
7 C
3 F
7.5 B
--
8.5 A
6 C
4.5 D
9.5 A
7 C
3 F
7.5 B
```

Com essas notas e faixas, uma nota de 7.5 vira B, e uma de 4.5 vira D: os limites contam como parte da faixa de cima.

## Requisitos

1. A lista das notas fica no começo do programa, uma única vez.
2. A primeira parte usa `for`, com `if`, `elif` e `else` para escolher o conceito.
3. A linha `--` separa as duas partes.
4. A segunda parte usa `while`, `len()` e um índice, com as mesmas faixas.
5. As duas partes mostram as mesmas linhas.
6. O programa continua certo se uma nota for acrescentada à lista.
7. O código tem comentários que explicam cada parte.

## Antes de enviar

- O programa roda sem erro.
- A saída é igual ao exemplo, linha por linha.
- Os limites 8.5, 7.5, 6, 4.5 e abaixo de 4.5 foram testados.
- A condição do `while` usa `<`, e não `<=`.
- Nada que ainda não foi ensinado foi usado (nada de `range`).
