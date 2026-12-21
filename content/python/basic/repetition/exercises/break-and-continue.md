# Cumprimentar até "fim"

Escreva um programa que leia nomes, um por linha, e mostre "Olá, " e o nome para cada um, até que seja digitada a palavra "fim". O "fim" não recebe saudação. Use `while True` e `break`.

## Entrada

A entrada tem vários nomes, um por linha, terminando com `fim`. Os programas deste exercício leem com `input()` sem mensagem.

## Saída

A saída tem uma linha para cada nome, sem contar o `fim`.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Ana
Caio
fim
```

**Saída:**

```text
Olá, Ana
Olá, Caio
```

### Exemplo 2

**Entrada:**

```text
Bia
fim
```

**Saída:**

```text
Olá, Bia
```

# Pulando o 3

Escreva um programa que mostre os números de 1 a 5, um por linha, mas pule o número 3. Use `continue`.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter quatro linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
1
2
4
5
```

Atualize o contador **antes** do `continue`. Se esquecer, o programa nunca termina.

# O primeiro múltiplo de 7

Escreva um programa que leia um número inteiro e mostre o primeiro número maior que ele que seja múltiplo de 7. Use `while True` e `break`.

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

A saída deve ser uma única linha, só com o número.

## Exemplos

### Exemplo 1

**Entrada:** 20

**Saída:**

```text
21
```

### Exemplo 2

**Entrada:** 21

**Saída:**

```text
28
```

Atenção ao segundo exemplo: **maior** quer dizer "maior que", sem incluir o próprio número.

# Nota válida

Escreva um programa que leia uma nota entre 0 e 10 (inclusive). Se a nota estiver fora dessa faixa, mostre "Nota inválida." e leia de novo. Quando a nota for válida, mostre "Nota: " e o valor.

## Entrada

A entrada tem várias notas, números que podem ter ponto decimal, até uma ser válida.

## Saída

A saída tem uma linha "Nota inválida." para cada nota inválida e termina com a linha da nota válida.

## Exemplos

### Exemplo 1

**Entrada:**

```text
11
-2
7.5
```

**Saída:**

```text
Nota inválida.
Nota inválida.
Nota: 7.5
```

### Exemplo 2

**Entrada:** 10

**Saída:**

```text
Nota: 10.0
```

Os limites 0 e 10 são **válidos**. Teste os dois.

# Três tentativas

Escreva um programa que peça a senha, que é "1234", e dê no máximo 3 tentativas. Se a pessoa acertar, mostre "Acesso liberado" e pare. Se errar as 3 vezes, mostre "Acesso bloqueado".

## Entrada

A entrada tem de 1 a 3 linhas, cada uma com uma tentativa de senha, como texto.

## Saída

A saída é uma única linha: `Acesso liberado` ou `Acesso bloqueado`.

## Exemplos

### Exemplo 1

**Entrada:**

```text
0000
1234
```

**Saída:**

```text
Acesso liberado
```

### Exemplo 2

**Entrada:**

```text
1
2
3
```

**Saída:**

```text
Acesso bloqueado
```

Use um **contador de tentativas** e `break` nos dois casos de saída.

# Mini-projeto: Meta de poupança

Escreva um programa que calcule em quantos meses uma meta de poupança é alcançada. A pessoa informa um valor inicial, um depósito mensal, uma taxa de juros mensal (em porcentagem) e a meta. A cada mês, o novo saldo é o saldo anterior multiplicado por (1 + taxa / 100), mais o depósito.

## Entrada

A entrada tem quatro números, um por linha, nesta ordem: o valor inicial, o depósito mensal, a taxa mensal em porcentagem e a meta. Os programas deste exercício leem com `input()` sem mensagem.

O depósito e a taxa não podem ser negativos, e a meta tem de ser maior que zero. Se um valor não respeitar a regra, o programa mostra "Valor inválido." e lê o mesmo valor de novo.

## Saída

A saída tem uma linha "Valor inválido." para cada valor recusado e, no fim, uma frase com o resultado. Se a meta não for alcançada em 600 meses, o programa para e avisa.

## Exemplos

### Exemplo 1

**Entrada:**

```text
1000
200
0
1600
```

**Saída:**

```text
Meta alcançada em 3 meses.
Saldo final: 1600.0
```

### Exemplo 2

**Entrada:**

```text
1000
-50
200
0
0
1600
```

**Saída:**

```text
Valor inválido.
Valor inválido.
Meta alcançada em 3 meses.
Saldo final: 1600.0
```

### Exemplo 3

**Entrada:**

```text
500
0
0
1000
```

**Saída:**

```text
Meta não alcançada em 600 meses.
```

No terceiro exemplo o saldo nunca cresce, então o programa para no mês 600.

## Requisitos

1. O programa lê os quatro valores com `input()` e converte com `float()`.
2. O depósito, a taxa e a meta são validados com repetição: um valor inválido mostra "Valor inválido." e é lido de novo.
3. A repetição dos meses usa `while True` e `break`, com duas razões para sair: a meta alcançada ou o limite de 600 meses.
4. O saldo de cada mês é calculado com a fórmula do enunciado.
5. O programa mostra a mensagem certa para cada caso: meta alcançada (com o número de meses e o saldo final) ou meta não alcançada em 600 meses.
6. O código tem comentários que explicam a fórmula e as duas razões para sair.

## Antes de enviar

- O programa roda sem erro com os três exemplos.
- A saída é igual ao exemplo, linha por linha.
- Um depósito negativo, uma taxa negativa e uma meta zero são recusados.
- O programa para no mês 600 quando a meta é inalcançável, sem travar.
- Nada que ainda não foi ensinado foi usado (nada de listas nem de `for`).
