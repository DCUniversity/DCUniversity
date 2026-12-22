# Contagem regressiva

Escreva um programa que mostre uma contagem regressiva de 5 até 1, um número por linha, e no fim mostre "Fogo!".

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter seis linhas, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
5
4
3
2
1
Fogo!
```

O "Fogo!" fica **fora do laço**, pois só deve aparecer uma vez.

## Começo

Mostre a contagem de 5 até 1 com um laço while, e depois o "Fogo!".

## Verificações

- usa `while`

# Números pares

Escreva um programa que mostre os números pares de 2 até 10, um por linha. Use um laço `while` que some 2 a cada volta.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter cinco linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
2
4
6
8
10
```

Não use `if` para descobrir se o número é par: **o passo do contador resolve**.

## Começo

Mostre os pares de 2 até 10 com um laço while que soma 2 ao contador a cada volta.

## Verificações

- usa `while`
- não usa `if`

# De 1 até n

Escreva um programa que leia um número inteiro maior que zero e mostre todos os números de 1 até ele, um por linha.

## Entrada

A entrada tem uma linha, com um número inteiro maior que zero.

## Saída

A saída deve ter uma linha para cada número, de 1 até o número lido.

## Exemplos

### Exemplo 1

**Entrada:** 4

**Saída:**

```text
1
2
3
4
```

### Exemplo 2

**Entrada:** 1

**Saída:**

```text
1
```

Teste o limite: o número lido **aparece** na saída. Pense em `<` ou `<=`.

## Começo

Leia o número com input(), sem mensagem dentro dos parênteses, e mostre de 1 até ele com um laço while.

## Testes

### Teste 1

**Entrada:** 7

**Saída:**

```text
1
2
3
4
5
6
7
```

### Teste 2

**Entrada:** 2

**Saída:**

```text
1
2
```

# Repetir uma saudação

Escreva um programa que leia um número inteiro maior que zero e mostre a palavra "Olá" essa quantidade de vezes, uma por linha.

## Entrada

A entrada tem uma linha, com um número inteiro maior que zero.

## Saída

A saída deve ter tantas linhas quanto o número lido.

## Exemplos

### Exemplo 1

**Entrada:** 3

**Saída:**

```text
Olá
Olá
Olá
```

Se você começar o contador em 0, use `<`. Se começar em 1, use `<=`. **Os dois dão o mesmo resultado.**

## Começo

Leia o número com input(), sem mensagem dentro dos parênteses, e mostre "Olá" essa quantidade de vezes.

## Testes

### Teste 1

**Entrada:** 1

**Saída:**

```text
Olá
```

### Teste 2

**Entrada:** 5

**Saída:**

```text
Olá
Olá
Olá
Olá
Olá
```

# Conserte o laço infinito

Este programa deveria mostrar os números de 1 a 3, mas nunca termina. Conserte o código.

```python
contador = 1
while contador <= 3:
    print(contador)
```

## Entrada

Este programa não lê nada do teclado.

## Saída

Depois de consertado, a saída deve ter três linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
1
2
3
```

Escreva em um comentário **por que o programa original nunca terminava**.

## Começo

```python
contador = 1
while contador <= 3:
    print(contador)
```

## Verificações

- tem comentário

# Mini-projeto: Tabuada

Escreva um programa que leia um número inteiro e mostre a tabuada dele, de 1 a 10, uma conta por linha.

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

A saída deve ter exatamente dez linhas, no formato `n x i = resultado`.

## Exemplos

### Exemplo 1

**Entrada:** 7

**Saída:**

```text
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
7 x 4 = 28
7 x 5 = 35
7 x 6 = 42
7 x 7 = 49
7 x 8 = 56
7 x 9 = 63
7 x 10 = 70
```

## Requisitos

1. O número é lido com `input` e convertido com `int()`.
2. A tabuada é feita com um laço `while` e um contador que vai de 1 a 10.
3. O laço para exatamente depois da linha do 10: nem uma linha a mais, nem uma a menos.
4. Cada linha mostra o número, o contador e o resultado em um único `print`.
5. As contas são feitas no código, e não escritas à mão.
6. O código tem comentários que explicam o contador e a condição do laço.

## Antes de enviar

- O programa roda sem erro com vários números, inclusive 0 e um número negativo.
- A saída tem exatamente dez linhas.
- A última linha tem o contador 10, e a primeira o contador 1.
- Nada que ainda não foi ensinado foi usado (nada de listas, `for` nem `break`).
