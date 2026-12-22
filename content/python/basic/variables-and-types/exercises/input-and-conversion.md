# Olá com o nome

Escreva um programa que pergunte o nome da pessoa e mostre uma saudação com esse nome.

## Entrada

A entrada tem uma linha, com o nome da pessoa.

## Saída

A saída deve ter uma linha: a saudação, com uma vírgula depois de "Olá" e um ponto de exclamação no fim.

## Exemplos

### Exemplo 1

**Entrada:** Ana

**Saída:**

```text
Olá, Ana!
```

### Exemplo 2

**Entrada:** Carlos

**Saída:**

```text
Olá, Carlos!
```

Se você usar vírgulas no `print`, o Python coloca um espaço antes do `!`. **Junte os textos com `+`** para controlar os espaços.

## Começo

Leia o nome com input(), sem mensagem dentro dos parênteses, e mostre a saudação.

## Testes

### Teste 1

**Entrada:** Maria Clara

**Saída:**

```text
Olá, Maria Clara!
```

### Teste 2

**Entrada:** João

**Saída:**

```text
Olá, João!
```

# O dobro

Escreva um programa que leia um número inteiro e mostre o dobro dele.

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

A saída deve ser uma única linha, só com o número.

## Exemplos

### Exemplo 1

**Entrada:** 21

**Saída:**

```text
42
```

### Exemplo 2

**Entrada:** -5

**Saída:**

```text
-10
```

O `input` devolve texto. **Converta antes de multiplicar.**

## Começo

Leia o número com input(), sem mensagem dentro dos parênteses, converta e mostre o dobro.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
0
```

### Teste 2

**Entrada:** 1000

**Saída:**

```text
2000
```

# Área do retângulo

Escreva um programa que leia a base e a altura de um retângulo, em duas linhas, e mostre a área.

## Entrada

A entrada tem duas linhas, com dois números, que podem ter ponto decimal: a base e a altura.

## Saída

A saída deve ser uma única linha, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:**

```text
2.5
4
```

**Saída:**

```text
Área: 10.0
```

### Exemplo 2

**Entrada:**

```text
3
5
```

**Saída:**

```text
Área: 15.0
```

Use o tipo de conversão que aceita **números com ponto decimal**.

## Começo

Leia a base e a altura com input(), sem mensagem dentro dos parênteses, e mostre a área.

## Testes

### Teste 1

**Entrada:**

```text
0.5
0.5
```

**Saída:**

```text
Área: 0.25
```

### Teste 2

**Entrada:**

```text
10
0
```

**Saída:**

```text
Área: 0.0
```

# A média das notas

Escreva um programa que leia duas notas, em duas linhas, e mostre a média.

## Entrada

A entrada tem duas linhas, com duas notas, que podem ter ponto decimal.

## Saída

A saída deve ser uma única linha, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:**

```text
7.5
9
```

**Saída:**

```text
Média: 8.25
```

Cuidado com a ordem das contas: **a soma vem antes da divisão**.

## Começo

Leia as duas notas com input(), sem mensagem dentro dos parênteses, e mostre a média.

## Testes

### Teste 1

**Entrada:**

```text
10
10
```

**Saída:**

```text
Média: 10.0
```

### Teste 2

**Entrada:**

```text
0
5
```

**Saída:**

```text
Média: 2.5
```

### Teste 3

**Entrada:**

```text
6.5
7
```

**Saída:**

```text
Média: 6.75
```

# Conserte a idade

Este programa deveria mostrar a idade que a pessoa terá no ano que vem, mas dá um erro. Rode o programa, leia a mensagem e conserte o código.

```python
idade = input("Idade: ")
print("Ano que vem:", idade + 1)
```

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

Depois de consertado, a saída deve ter duas linhas, como no exemplo: a pergunta com a idade digitada, e a resposta.

## Exemplos

### Exemplo 1

**Entrada:** 20

**Saída:**

```text
Idade: 20
Ano que vem: 21
```

Escreva um comentário com o **tipo do erro** que aparecia antes de consertar.

## Começo

```python
idade = input("Idade: ")
print("Ano que vem:", idade + 1)
```

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
Idade: 0
Ano que vem: 1
```

### Teste 2

**Entrada:** 99

**Saída:**

```text
Idade: 99
Ano que vem: 100
```

## Verificações

- tem comentário

# Mini-projeto: Cadastro rápido

Escreva um programa que pergunte o nome, a idade e a altura de uma pessoa e mostre um cadastro. O cadastro mostra também a idade em meses.

## Entrada

A entrada tem três linhas: o nome, a idade (um número inteiro) e a altura (um número com ponto decimal).

## Saída

A saída deve ter quatro linhas, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Ana
20
1.75
```

**Saída:**

```text
=== CADASTRO ===
Nome: Ana
Idade: 20 anos (240 meses)
Altura: 1.75 m
```

### Exemplo 2

**Entrada:**

```text
Bruno
33
1.8
```

**Saída:**

```text
=== CADASTRO ===
Nome: Bruno
Idade: 33 anos (396 meses)
Altura: 1.8 m
```

## Requisitos

1. O programa usa `input` para ler o nome, a idade e a altura, cada um em uma variável.
2. A idade é convertida com `int()` e a altura com `float()`.
3. A idade em meses é calculada no código, com uma conta, e guardada em uma variável.
4. A linha da idade é montada com `str()` e `+`, para que o texto saia exatamente como no exemplo.
5. A linha do nome e a linha da altura são montadas como você preferir, desde que a saída seja igual ao exemplo.
6. O código tem comentários que explicam as partes principais.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- A saída é igual ao exemplo, linha por linha, inclusive os espaços.
- A idade em meses é calculada, e não digitada.
- A idade e a altura foram convertidas antes de serem usadas em contas.
- Nada que ainda não foi ensinado foi usado (nada de `if`).

# Projeto guiado: Caixa eletrônico, parte 2

Continue o arquivo `caixa.py` da parte 1. Agora o programa conhece a pessoa e a sua conta: pergunta o nome, mostra o saldo inicial e registra um depósito.

## Entrada

A entrada tem duas linhas: o nome da pessoa e o valor do depósito, um número que pode ter ponto decimal.

## Saída

A saída tem o cabeçalho e o menu da parte 1, seguidos das linhas abaixo.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Ana
50.5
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
Qual é o seu nome? Ana
Olá, Ana! Saldo inicial: 100.0
Quanto deseja depositar? 50.5
Depósito feito. Novo saldo: 150.5
```

## Requisitos

1. O saldo fica em uma variável, e o nome em outra.
2. O depósito é convertido com `float()` antes de ser somado.
3. O saldo novo é guardado na mesma variável do saldo.
4. As linhas da saudação e do saldo são montadas como você preferir, desde que a saída seja igual ao exemplo.
5. Os comentários da parte 1 continuam, e há comentários nos blocos novos.
6. O cabeçalho e o menu da parte 1 continuam no começo do arquivo `caixa.py`, e o saldo inicial é 100.0.

## Antes de enviar

- O programa roda sem erro com o exemplo.
- A saída é igual ao exemplo, linha por linha.
- O saldo inicial aparece escrito uma só vez no código.
- A parte 1 continua funcionando: cabeçalho e menu estão no lugar.
