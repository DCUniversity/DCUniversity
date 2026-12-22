# Apresentação

Escreva um programa que leia um nome e uma idade e mostre a frase "Ana tem 20 anos. Daqui a 10 anos terá 30." (com os valores digitados). Use um f-string.

## Entrada

A entrada tem duas linhas: o nome e a idade (um número inteiro).

## Saída

A saída é uma linha.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Ana
20
```

**Saída:**

```text
Ana tem 20 anos. Daqui a 10 anos terá 30.
```

### Exemplo 2

**Entrada:**

```text
Caio
7
```

**Saída:**

```text
Caio tem 7 anos. Daqui a 10 anos terá 17.
```

## Começo

Leia o nome e a idade com input(), sem mensagem dentro dos parênteses, e mostre a frase com um f-string.

## Testes

### Teste 1

**Entrada:**

```text
Maria Clara
0
```

**Saída:**

```text
Maria Clara tem 0 anos. Daqui a 10 anos terá 10.
```

### Teste 2

**Entrada:**

```text
Zé
95
```

**Saída:**

```text
Zé tem 95 anos. Daqui a 10 anos terá 105.
```

## Verificações

- usa `f-string`

# Preço do pacote

Escreva um programa que leia o preço de um produto (com ponto decimal) e a quantidade (inteira) e mostre o total com duas casas decimais, no formato `Total: R$ 22.50`.

## Entrada

A entrada tem duas linhas: o preço e a quantidade.

## Saída

A saída é uma linha.

## Exemplos

### Exemplo 1

**Entrada:**

```text
7.5
3
```

**Saída:**

```text
Total: R$ 22.50
```

### Exemplo 2

**Entrada:**

```text
10
1
```

**Saída:**

```text
Total: R$ 10.00
```

O total é um `float`, e o formato `.2f` mostra sempre duas casas, até em `10.00`.

## Começo

Leia o preço e a quantidade com input(), sem mensagem dentro dos parênteses, e mostre o total com duas casas decimais.

## Testes

### Teste 1

**Entrada:**

```text
0.1
3
```

**Saída:**

```text
Total: R$ 0.30
```

### Teste 2

**Entrada:**

```text
19.99
0
```

**Saída:**

```text
Total: R$ 0.00
```

### Teste 3

**Entrada:**

```text
2.5
100
```

**Saída:**

```text
Total: R$ 250.00
```

# Linha de recibo

Escreva um programa que leia o nome de um produto, uma quantidade (inteira) e um preço unitário e mostre uma linha de recibo no formato `Pão x 3 = R$ 10.50`.

## Entrada

A entrada tem três linhas: o produto, a quantidade e o preço.

## Saída

A saída é uma linha.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Pão
3
3.5
```

**Saída:**

```text
Pão x 3 = R$ 10.50
```

## Começo

Leia o produto, a quantidade e o preço com input(), sem mensagem dentro dos parênteses, e mostre a linha do recibo.

## Testes

### Teste 1

**Entrada:**

```text
Leite integral
1
4.99
```

**Saída:**

```text
Leite integral x 1 = R$ 4.99
```

### Teste 2

**Entrada:**

```text
Ovo
12
0.75
```

**Saída:**

```text
Ovo x 12 = R$ 9.00
```

# Média formatada

Escreva um programa que leia três notas (com ponto decimal) e mostre a média com duas casas decimais, no formato `Média: 7.33`.

## Entrada

A entrada tem três linhas, cada uma com uma nota.

## Saída

A saída é uma linha.

## Exemplos

### Exemplo 1

**Entrada:**

```text
7
8
7
```

**Saída:**

```text
Média: 7.33
```

### Exemplo 2

**Entrada:**

```text
10
10
10
```

**Saída:**

```text
Média: 10.00
```

## Começo

Leia as três notas com input(), sem mensagem dentro dos parênteses, e mostre a média com duas casas decimais.

## Testes

### Teste 1

**Entrada:**

```text
0
0
0
```

**Saída:**

```text
Média: 0.00
```

### Teste 2

**Entrada:**

```text
9.5
8.25
7
```

**Saída:**

```text
Média: 8.25
```

### Teste 3

**Entrada:**

```text
6
7
7
```

**Saída:**

```text
Média: 6.67
```

# Qual é o erro?

O programa abaixo deveria mostrar "Olá, Ana!", mas mostra `Olá, {nome}!`. Descubra o que falta e corrija.

```python
nome = "Ana"
print("Olá, {nome}!")
```

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída do programa corrigido.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Olá, Ana!
```

## Começo

```python
nome = "Ana"
print("Olá, {nome}!")
```

## Verificações

- usa `f-string`

# Mini-projeto: Formatador de CPF com f-strings

Refaça o "Formatador de CPF" do deck anterior, agora com f-strings em vez de `+` e vírgulas. A saída deve ser **exatamente a mesma**. A mensagem de tamanho errado também usa uma expressão dentro das chaves, para mostrar quantos caracteres foram digitados.

## Entrada

A entrada tem uma linha, com o CPF (use números de teste, nunca um CPF real). Os programas deste exercício leem com `input()` sem mensagem. O CPF continua sendo texto.

## Saída

A saída é igual à do projeto anterior.

## Exemplos

### Exemplo 1

**Entrada:** 12345678909

**Saída:**

```text
Primeiro dígito: 1
Último dígito: 9
CPF: 123.456.789-09
Escondido: ***.***.***-09
```

### Exemplo 2

**Entrada:** 123

**Saída:**

```text
CPF deve ter 11 dígitos.
Você digitou 3 caracteres.
```

## Requisitos

1. O CPF é lido com `input()`, passa por `strip()` e continua sendo texto.
2. O tamanho é conferido com `len()`, e um tamanho diferente de 11 mostra a mensagem de erro.
3. Todas as linhas de saída são montadas com f-strings.
4. A mensagem de tamanho usa `len()` dentro das chaves.
5. O CPF formatado usa fatias dentro das chaves.
6. A saída é igual, linha por linha, à do programa feito com `+`.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- A saída é igual ao exemplo, linha por linha.
- Nenhuma linha usa `+` para juntar textos.
- O `f` não foi esquecido em nenhuma linha (senão as chaves aparecem na saída).
- Nada que ainda não foi ensinado foi usado (nada de `replace` nem `split`).
