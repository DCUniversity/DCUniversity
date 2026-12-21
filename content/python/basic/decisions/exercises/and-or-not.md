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

# Projeto guiado: Caixa eletrônico, parte 3

Continue o arquivo `caixa.py` da parte 2. Agora o menu funciona, para uma operação por vez: o programa pergunta a opção e executa só essa. O saque só acontece se houver saldo suficiente.

## Entrada

A entrada tem a opção escolhida e, nas opções 1 e 2, o valor da operação.

## Saída

A saída tem o cabeçalho e o menu, a pergunta da opção e o resultado da operação.

## Exemplos

### Exemplo 1

**Entrada:**

```text
2
200
```

**Saída:**

```text
==============================
CAIXA ELETRÔNICO
==============================
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 2
Quanto deseja sacar? 200
Saldo insuficiente.
```

### Exemplo 2

**Entrada:**

```text
2
30
```

**Saída:**

```text
==============================
CAIXA ELETRÔNICO
==============================
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 2
Quanto deseja sacar? 30
Saque feito. Novo saldo: 70.0
```

### Exemplo 3

**Entrada:** 7

**Saída:**

```text
==============================
CAIXA ELETRÔNICO
==============================
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 7
Opção inválida.
```

## Passos

1. Mantenha o cabeçalho, o menu e o saldo inicial (100.0) da parte anterior. O nome e o depósito da parte 2 deixam de ser pedidos logo de início: eles passam a fazer parte das opções.
2. Peça a opção e converta para número.
3. Use `if`, `elif` e `else` para tratar uma opção por vez: 1 deposita, 2 saca, 3 mostra o saldo, 4 diz "Até logo!" e qualquer outra mostra "Opção inválida."
4. No saque, compare o valor com o saldo. Só desconte se o saldo for suficiente. Caso contrário, mostre "Saldo insuficiente."
5. Teste cada opção, e teste os limites do saque: um valor menor, igual e maior que o saldo.

## Requisitos

1. O menu é decidido com `if`, `elif` e `else`.
2. O saque só altera o saldo quando o valor é menor ou igual ao saldo.
3. Um valor igual ao saldo é aceito, e deixa o saldo zerado.
4. A opção 3 mostra o saldo atual, a opção 4 mostra "Até logo!" e qualquer outro valor mostra "Opção inválida."
5. Os comentários continuam, e os blocos novos também têm comentários.

## Antes de enviar

- O programa roda sem erro para as quatro opções e para uma opção inválida.
- Um saque igual ao saldo funciona, e um saque maior é recusado.
- A saída é igual aos exemplos, linha por linha.
- O saldo nunca fica negativo.
