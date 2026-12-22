# Soma até n

Escreva um programa que leia um número inteiro maior que zero e mostre a soma de todos os números de 1 até ele.

## Entrada

A entrada tem uma linha, com um número inteiro maior que zero.

## Saída

A saída deve ser uma única linha, só com a soma.

## Exemplos

### Exemplo 1

**Entrada:** 5

**Saída:**

```text
15
```

### Exemplo 2

**Entrada:** 10

**Saída:**

```text
55
```

O acumulador começa em **0**.

## Começo

Leia o número com input(), sem mensagem dentro dos parênteses, e some de 1 até ele com um acumulador.

## Testes

### Teste 1

**Entrada:** 1

**Saída:**

```text
1
```

### Teste 2

**Entrada:** 100

**Saída:**

```text
5050
```

# Fatorial

Escreva um programa que leia um número inteiro maior ou igual a zero e mostre o produto de todos os inteiros de 1 até ele. O produto de nenhum número, quando o número lido é 0, vale 1.

## Entrada

A entrada tem uma linha, com um número inteiro maior ou igual a zero.

## Saída

A saída deve ser uma única linha, só com o produto.

## Exemplos

### Exemplo 1

**Entrada:** 5

**Saída:**

```text
120
```

### Exemplo 2

**Entrada:** 0

**Saída:**

```text
1
```

Neste caso o acumulador começa em **1**. Escreva um comentário explicando por quê.

## Começo

Leia o número com input(), sem mensagem dentro dos parênteses, e multiplique de 1 até ele com um acumulador.

## Testes

### Teste 1

**Entrada:** 1

**Saída:**

```text
1
```

### Teste 2

**Entrada:** 10

**Saída:**

```text
3628800
```

## Verificações

- tem comentário

# Quantos múltiplos de 3

Escreva um programa que mostre quantos múltiplos de 3 existem de 1 até 30.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ser uma única linha, só com a quantidade.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
10
```

Um número é múltiplo de 3 quando o resto da divisão por 3 é 0. **Use um contador.**

## Começo

Passe pelos números de 1 até 30 com um laço while e conte os múltiplos de 3.

## Verificações

- usa `while`

# Somar até o zero

Escreva um programa que leia números inteiros, um por linha, até que o número 0 seja digitado, e mostre a soma de todos eles. O 0 não entra na soma.

## Entrada

A entrada tem vários números, um por linha, terminando com 0.

## Saída

A saída deve ser uma única linha, só com a soma.

## Exemplos

### Exemplo 1

**Entrada:**

```text
5
3
2
0
```

**Saída:**

```text
10
```

### Exemplo 2

**Entrada:** 0

**Saída:**

```text
0
```

Repare no segundo exemplo: **o programa deve funcionar mesmo quando nenhum número é digitado antes do 0.**

## Começo

Leia os números com input(), sem mensagem dentro dos parênteses, até o 0, e mostre a soma.

## Testes

### Teste 1

**Entrada:**

```text
-5
5
1
0
```

**Saída:**

```text
1
```

### Teste 2

**Entrada:**

```text
100
0
```

**Saída:**

```text
100
```

# Senha de 4 dígitos

Escreva um programa que peça uma senha numérica de 4 dígitos, isto é, um número inteiro de 1000 a 9999, e repita a pergunta enquanto a pessoa digitar um número fora dessa faixa. Ao receber um valor válido, mostre "Senha aceita".

## Entrada

A entrada tem várias linhas, com números inteiros, até que um valor válido seja digitado.

## Saída

Cada resposta inválida mostra "Inválida." e uma nova pergunta. Quando a senha é válida, a saída termina com "Senha aceita".

## Exemplos

### Exemplo 1

**Entrada:**

```text
12
99999
4521
```

**Saída:**

```text
Senha: 12
Inválida.
Senha: 99999
Inválida.
Senha: 4521
Senha aceita
```

Use `or` na condição do laço.

## Começo

Pergunte a senha com input("Senha: ") e repita a pergunta com um laço while enquanto ela estiver fora da faixa.

## Testes

### Teste 1

**Entrada:** 1000

**Saída:**

```text
Senha: 1000
Senha aceita
```

### Teste 2

**Entrada:**

```text
10000
9999
```

**Saída:**

```text
Senha: 10000
Inválida.
Senha: 9999
Senha aceita
```

### Teste 3

**Entrada:**

```text
999
0
1000
```

**Saída:**

```text
Senha: 999
Inválida.
Senha: 0
Inválida.
Senha: 1000
Senha aceita
```

## Verificações

- usa `while`
- usa `or`

# Mini-projeto: Média de notas

Escreva um programa que leia as notas de uma turma, uma por linha, até que seja digitado -1. As notas digitadas são sempre válidas. O programa mostra quantas notas foram digitadas, a soma, a média e quantas notas são 6 ou mais.

## Entrada

A entrada tem várias notas (números que podem ter ponto decimal), uma por linha, terminando com -1.

## Saída

A saída deve ter quatro linhas, como no exemplo. Se nenhuma nota for digitada, a saída tem só a primeira linha e a mensagem do exemplo 2.

## Exemplos

### Exemplo 1

**Entrada:**

```text
7
5.5
9
4
-1
```

**Saída:**

```text
Notas: 4
Soma: 25.5
Média: 6.375
Notas 6 ou mais: 2
```

### Exemplo 2

**Entrada:** -1

**Saída:**

```text
Notas: 0
Nenhuma nota digitada
```

## Requisitos

1. As notas são lidas com `input` e convertidas com `float()`, uma por volta do laço.
2. O -1 é o valor de parada: ele não entra na soma nem na contagem.
3. O programa usa um acumulador para a soma e dois contadores: um para o total de notas e outro para as notas 6 ou mais.
4. A média é calculada só se houver pelo menos uma nota, e o programa nunca divide por zero.
5. O `input` aparece uma vez antes do laço e uma vez no fim do bloco.
6. O código tem comentários que explicam cada variável: o que ela guarda e quando muda.

## Antes de enviar

- O programa roda sem erro com os dois exemplos e com um único valor antes do -1.
- A saída é igual ao exemplo, linha por linha.
- Um programa que recebe só -1 não mostra erro.
- A nota 6 conta como "6 ou mais".
- Nada que ainda não foi ensinado foi usado (nada de `break`, de listas ou de `for`).
