# Faixa etária

Escreva um programa que leia uma idade e mostre "Adolescente" se ela estiver entre 12 e 17 anos (inclusive), e "Outra faixa" nos demais casos.

## Entrada

A entrada tem uma linha, com a idade, um número inteiro.

## Saída

A saída deve ser uma única linha: `Adolescente` ou `Outra faixa`.

## Exemplos

### Exemplo 1

**Entrada:** 15

**Saída:**

```text
Adolescente
```

### Exemplo 2

**Entrada:** 18

**Saída:**

```text
Outra faixa
```

### Exemplo 3

**Entrada:** 12

**Saída:**

```text
Adolescente
```

Teste os limites **11, 12, 17 e 18**.

# Fim de semana

Escreva um programa que leia o número de um dia da semana (1 para segunda, 2 para terça, e assim até 7 para domingo) e mostre "Fim de semana" se for sábado (6) ou domingo (7), e "Dia útil" nos demais casos.

## Entrada

A entrada tem uma linha, com um número de 1 a 7.

## Saída

A saída deve ser uma única linha.

## Exemplos

### Exemplo 1

**Entrada:** 6

**Saída:**

```text
Fim de semana
```

### Exemplo 2

**Entrada:** 3

**Saída:**

```text
Dia útil
```

Use `or` com **duas comparações completas**.

# Fora da faixa

Escreva um programa que leia uma temperatura e mostre "Fora do normal" se ela for menor que 36 ou maior que 37.5, e "Normal" caso contrário. Use `not` ao menos uma vez.

## Entrada

A entrada tem uma linha, com a temperatura, um número que pode ter ponto decimal.

## Saída

A saída deve ser uma única linha.

## Exemplos

### Exemplo 1

**Entrada:** 36.5

**Saída:**

```text
Normal
```

### Exemplo 2

**Entrada:** 38

**Saída:**

```text
Fora do normal
```

### Exemplo 3

**Entrada:** 37.5

**Saída:**

```text
Normal
```

Pense no que acontece **exatamente no limite**: 36 e 37.5 são normais.

# Conserte a condição

Este programa deveria dizer se uma nota é válida (entre 0 e 10, inclusive), mas a condição tem um erro. Conserte o código.

```python
nota = float(input("Nota: "))
if nota >= 0 and <= 10:
    print("Nota válida")
else:
    print("Nota inválida")
```

## Entrada

A entrada tem uma linha, com a nota.

## Saída

Depois de consertado, a saída deve ter a pergunta e a resposta.

## Exemplos

### Exemplo 1

**Entrada:** 7.5

**Saída:**

```text
Nota: 7.5
Nota válida
```

### Exemplo 2

**Entrada:** 11

**Saída:**

```text
Nota: 11
Nota inválida
```

Escreva em um comentário o **tipo do erro** que o Python mostrava.

# Mini-projeto: Ingresso do cinema

Escreva um programa que calcule o preço do ingresso de um cinema. As regras foram inventadas para o exercício: não são regras reais.

- O ingresso inteiro custa 40.
- Quem tem menos de 6 anos ou 65 anos ou mais entra de graça.
- Quem é estudante, ou tem menos de 12 anos, paga meia: metade do preço. A meia só vale para quem não entra de graça.
- Na terça-feira há 5 de desconto no preço, exceto para quem entra de graça.

## Entrada

A entrada tem três linhas: a idade (um número inteiro), se a pessoa é estudante (`s` ou `n`) e se o dia é terça-feira (`s` ou `n`).

## Saída

A saída deve ter duas linhas: o tipo do ingresso (`Gratuito`, `Meia` ou `Inteira`) e o preço.

## Exemplos

### Exemplo 1

**Entrada:**

```text
30
n
n
```

**Saída:**

```text
Tipo: Inteira
Preço: 40.0
```

### Exemplo 2

**Entrada:**

```text
65
s
s
```

**Saída:**

```text
Tipo: Gratuito
Preço: 0.0
```

### Exemplo 3

**Entrada:**

```text
20
s
s
```

**Saída:**

```text
Tipo: Meia
Preço: 15.0
```

### Exemplo 4

**Entrada:**

```text
12
n
s
```

**Saída:**

```text
Tipo: Inteira
Preço: 35.0
```

## Requisitos

1. O programa lê a idade (com `int()`) e as duas respostas `s` ou `n` (comparadas com `==`).
2. A gratuidade é decidida com `or`.
3. A meia-entrada é decidida com `or`, e só vale se o ingresso não for gratuito.
4. O desconto de terça é decidido com `and`, e só vale se o ingresso não for gratuito.
5. O programa usa `not` pelo menos uma vez.
6. Os limites 5, 6, 11, 12, 64 e 65 dão o resultado certo.
7. O código tem comentários que explicam cada bloco.

## Antes de enviar

- O programa roda sem erro com os quatro exemplos.
- A saída é igual ao exemplo, linha por linha.
- Os seis limites de idade (5, 6, 11, 12, 64 e 65) foram testados.
- Quem entra de graça nunca recebe desconto de terça, nem preço negativo.
- Nada que ainda não foi ensinado foi usado (nada de listas nem de laços).
