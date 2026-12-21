# Par ou ímpar

Escreva um programa que leia um número inteiro e mostre "Par" se ele for par, e "Ímpar" se ele for ímpar.

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

A saída deve ser uma única palavra: `Par` ou `Ímpar`.

## Exemplos

### Exemplo 1

**Entrada:** 8

**Saída:**

```text
Par
```

### Exemplo 2

**Entrada:** 7

**Saída:**

```text
Ímpar
```

Um número é par quando o resto da divisão por 2 é zero.

# O maior de dois

Escreva um programa que leia dois números inteiros, em duas linhas, e mostre o maior deles. Se os dois forem iguais, mostre o primeiro.

## Entrada

A entrada tem duas linhas, com dois números inteiros.

## Saída

A saída deve ser uma única linha, só com o número.

## Exemplos

### Exemplo 1

**Entrada:**

```text
3
8
```

**Saída:**

```text
8
```

### Exemplo 2

**Entrada:**

```text
5
5
```

**Saída:**

```text
5
```

Teste também com os números **em ordem trocada** para ter certeza de que o programa funciona nos dois casos.

# Desconto na compra

Escreva um programa que leia o valor de uma compra. Se o valor for 100 ou mais, a loja dá 10% de desconto. Mostre o valor final.

## Entrada

A entrada tem uma linha, com o valor da compra, um número que pode ter ponto decimal.

## Saída

A saída deve ser uma única linha, só com o valor final.

## Exemplos

### Exemplo 1

**Entrada:** 150

**Saída:**

```text
135.0
```

### Exemplo 2

**Entrada:** 80

**Saída:**

```text
80.0
```

### Exemplo 3

**Entrada:** 100

**Saída:**

```text
90.0
```

O limite é o valor **100**: teste exatamente esse número.

# Sinal do número

Escreva um programa que leia um número inteiro e mostre se ele é "Positivo", "Negativo" ou "Zero".

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

A saída deve ser uma única palavra.

## Exemplos

### Exemplo 1

**Entrada:** 12

**Saída:**

```text
Positivo
```

### Exemplo 2

**Entrada:** -3

**Saída:**

```text
Negativo
```

### Exemplo 3

**Entrada:** 0

**Saída:**

```text
Zero
```

Use `if`, `elif` e `else`. **Pense na ordem** das três perguntas.

# Conserte o programa

Este programa deveria dizer se uma pessoa pode votar, ou seja, se tem 16 anos ou mais, mas tem dois erros de sintaxe. Conserte os dois.

```python
idade = int(input("Idade: "))
if idade = 16
    print("Pode votar")
else:
    print("Não pode votar")
```

## Entrada

A entrada tem uma linha, com a idade.

## Saída

Depois de consertado, a saída deve ter a pergunta e uma resposta.

## Exemplos

### Exemplo 1

**Entrada:** 17

**Saída:**

```text
Idade: 17
Pode votar
```

### Exemplo 2

**Entrada:** 15

**Saída:**

```text
Idade: 15
Não pode votar
```

Antes de consertar, **escreva em um comentário** o tipo de cada erro que o Python mostra. Atenção: a condição também não representa "16 anos ou mais".

# Mini-projeto: Conceito da disciplina

Escreva um programa que leia a nota final de um aluno e mostre o conceito correspondente.

## Entrada

A entrada tem uma linha, com a nota, um número que pode ter ponto decimal.

## Saída

A saída deve ser uma única linha: `Conceito: ` e a letra. Os conceitos são:

- A, a partir de 8.5
- B, de 7.5 até 8.49
- C, de 6.0 até 7.49
- D, de 4.5 até 5.99
- F, abaixo de 4.5

Estas faixas foram inventadas para o exercício.

## Exemplos

### Exemplo 1

**Entrada:** 9

**Saída:**

```text
Conceito: A
```

### Exemplo 2

**Entrada:** 7.5

**Saída:**

```text
Conceito: B
```

### Exemplo 3

**Entrada:** 4.49

**Saída:**

```text
Conceito: F
```

## Requisitos

1. A nota é lida com `input` e convertida com `float()`.
2. O conceito é decidido com `if`, `elif` e `else`, sem repetir a mesma condição.
3. Cada `elif` verifica **só o limite inferior** da sua faixa. A ordem das verificações garante o limite superior.
4. O programa dá o resultado certo exatamente nos limites: 8.5, 7.5, 6.0, 4.5 e os números logo abaixo deles (8.49, 7.49, 5.99, 4.49).
5. O resultado é mostrado em um único `print`, no fim, ou em um `print` por ramo.
6. O código tem comentários que explicam por que a ordem das verificações importa.

## Antes de enviar

- O programa roda sem erro.
- A saída é igual ao exemplo para cada um dos limites.
- Nenhum `elif` verifica o limite superior da sua faixa.
- A ordem das condições vai da maior nota para a menor.
- Nada que ainda não foi ensinado foi usado (nada de `and`, `or` ou `not`).
