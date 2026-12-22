# Maior ou igual

Escreva um programa que leia dois números inteiros, em duas linhas, e mostre se o primeiro é maior que o segundo e se os dois são iguais.

## Entrada

A entrada tem duas linhas, com dois números inteiros.

## Saída

A saída deve ter duas linhas, com `True` ou `False`: primeiro a pergunta "o primeiro é maior?" e depois "são iguais?".

## Exemplos

### Exemplo 1

**Entrada:**

```text
5
3
```

**Saída:**

```text
True
False
```

### Exemplo 2

**Entrada:**

```text
4
4
```

**Saída:**

```text
False
True
```

Lembre que o `input` devolve texto. **Converta os dois números antes de comparar.**

## Começo

Leia os dois números com input(), sem mensagem dentro dos parênteses, e mostre as duas comparações.

## Testes

### Teste 1

**Entrada:**

```text
3
5
```

**Saída:**

```text
False
False
```

### Teste 2

**Entrada:**

```text
-2
-2
```

**Saída:**

```text
False
True
```

### Teste 3

**Entrada:**

```text
0
-1
```

**Saída:**

```text
True
False
```

# Par ou ímpar

Escreva um programa que leia um número inteiro e mostre `True` se ele é par e `False` se é ímpar.

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

A saída deve ser uma única linha: `True` ou `False`.

## Exemplos

### Exemplo 1

**Entrada:** 8

**Saída:**

```text
True
```

### Exemplo 2

**Entrada:** 7

**Saída:**

```text
False
```

Um número é par quando o **resto da divisão por 2** é zero.

## Começo

Leia o número com input(), sem mensagem dentro dos parênteses, e mostre se ele é par.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
True
```

### Teste 2

**Entrada:** -3

**Saída:**

```text
False
```

# Maioridade

Escreva um programa que leia uma idade e mostre se a pessoa é maior de idade, isto é, se tem 18 anos ou mais.

## Entrada

A entrada tem uma linha, com a idade, um número inteiro.

## Saída

A saída deve ser uma única linha, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** 17

**Saída:**

```text
Maior de idade? False
```

### Exemplo 2

**Entrada:** 18

**Saída:**

```text
Maior de idade? True
```

O limite é o valor **18**: pense no comparador que inclui o limite.

## Começo

Leia a idade com input(), sem mensagem dentro dos parênteses, e mostre se a pessoa é maior de idade.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
Maior de idade? False
```

### Teste 2

**Entrada:** 60

**Saída:**

```text
Maior de idade? True
```

# A mesma palavra

Escreva um programa que leia duas palavras, em duas linhas, e mostre `True` se elas são exatamente iguais, e `False` caso contrário.

## Entrada

A entrada tem duas linhas, com duas palavras.

## Saída

A saída deve ser uma única linha: `True` ou `False`.

## Exemplos

### Exemplo 1

**Entrada:**

```text
casa
casa
```

**Saída:**

```text
True
```

### Exemplo 2

**Entrada:**

```text
casa
Casa
```

**Saída:**

```text
False
```

Escreva um comentário explicando **por que o segundo exemplo dá `False`**.

## Começo

Leia as duas palavras com input(), sem mensagem dentro dos parênteses, e mostre se são iguais.

## Testes

### Teste 1

**Entrada:**

```text
mar
mares
```

**Saída:**

```text
False
```

### Teste 2

**Entrada:**

```text
água
água
```

**Saída:**

```text
True
```

## Verificações

- tem comentário

# Mini-projeto: Tabela de comparações

Escreva um programa que leia dois números inteiros e mostre uma tabela com as seis comparações entre eles, mais duas comparações de contas feitas com os números e o tipo de cada número.

## Entrada

A entrada tem duas linhas, com dois números inteiros: `a` e `b`.

## Saída

A saída deve ter dez linhas, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:**

```text
7
3
```

**Saída:**

```text
a == b: False
a != b: True
a < b: False
a > b: True
a <= b: False
a >= b: True
a + b == 10: True
a / 2 == 3.5: True
Tipo de a: <class 'int'>
Tipo de b: <class 'int'>
```

### Exemplo 2

**Entrada:**

```text
4
4
```

**Saída:**

```text
a == b: True
a != b: False
a < b: False
a > b: False
a <= b: True
a >= b: True
a + b == 10: False
a / 2 == 3.5: False
Tipo de a: <class 'int'>
Tipo de b: <class 'int'>
```

## Requisitos

1. O programa lê os dois números com `input` e converte os dois com `int()`.
2. Cada uma das seis comparações usa um operador diferente: `==`, `!=`, `<`, `>`, `<=` e `>=`.
3. Cada linha mostra o rótulo e o resultado no mesmo `print`, separados por vírgula.
4. As duas últimas comparações usam contas com `a` e `b`, escritas como no exemplo.
5. O tipo de cada número é mostrado com `type()`.
6. O código é dividido em blocos separados por uma linha em branco, cada um com um comentário.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- A saída é igual ao exemplo, linha por linha.
- Os seis operadores de comparação aparecem, cada um uma vez.
- Cada bloco tem um comentário e uma linha em branco antes do próximo.
- Nada que ainda não foi ensinado foi usado (nada de `if`).
