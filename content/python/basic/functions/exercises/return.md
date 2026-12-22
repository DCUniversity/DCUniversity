# Quadrado

Escreva um programa que defina a função `quadrado(n)`, que **devolve** o quadrado de n. O programa lê um número inteiro e mostra o quadrado dele e o quadrado do quadrado.

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:** 3

**Saída:**

```text
9
81
```

### Exemplo 2

**Entrada:** -2

**Saída:**

```text
4
16
```

O quadrado do quadrado é `quadrado(quadrado(n))`.

## Começo

Defina quadrado(n) com return, leia o número com input(), sem mensagem dentro dos parênteses, e mostre o quadrado e o quadrado do quadrado.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
0
0
```

### Teste 2

**Entrada:** 10

**Saída:**

```text
100
10000
```

## Verificações

- define a função `quadrado(n)`
- usa `return`

# É maior de idade?

Escreva um programa que defina a função `maior_de_idade(idade)`, que devolve `True` se a idade é 18 ou mais e `False` caso contrário. O programa lê uma idade e mostra "Pode entrar" ou "Não pode entrar", usando a função em um `if`.

## Entrada

A entrada tem uma linha, com a idade (número inteiro).

## Saída

A saída é uma linha.

## Exemplos

### Exemplo 1

**Entrada:** 18

**Saída:**

```text
Pode entrar
```

### Exemplo 2

**Entrada:** 17

**Saída:**

```text
Não pode entrar
```

## Começo

Defina maior_de_idade(idade) com return, leia a idade com input(), sem mensagem dentro dos parênteses, e use a função em um if.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
Não pode entrar
```

### Teste 2

**Entrada:** 99

**Saída:**

```text
Pode entrar
```

## Verificações

- define a função `maior_de_idade(idade)`
- usa `return`
- usa `if`

# Maior de três

Escreva um programa que defina a função `maior(a, b)`, que devolve o maior de dois números, e use-a duas vezes para achar o maior de três números lidos do teclado.

## Entrada

A entrada tem três linhas, cada uma com um número inteiro.

## Saída

A saída é o maior dos três.

## Exemplos

### Exemplo 1

**Entrada:**

```text
4
9
2
```

**Saída:**

```text
9
```

### Exemplo 2

**Entrada:**

```text
5
5
5
```

**Saída:**

```text
5
```

## Começo

Defina maior(a, b) com return, leia os três números com input(), sem mensagem dentro dos parênteses, e use a função duas vezes.

## Testes

### Teste 1

**Entrada:**

```text
-1
-5
-3
```

**Saída:**

```text
-1
```

### Teste 2

**Entrada:**

```text
1
2
3
```

**Saída:**

```text
3
```

### Teste 3

**Entrada:**

```text
3
2
1
```

**Saída:**

```text
3
```

## Verificações

- define a função `maior(a, b)`
- usa `maior()` exatamente 2 vezes

# Média por função

Escreva um programa que defina a função `media(a, b, c)`, que devolve a média de três notas, e a função `situacao(nota)`, que devolve "Aprovado" se a nota é 6 ou mais e "Reprovado" se não é. O programa lê três notas e mostra a média com uma casa decimal e a situação.

## Entrada

A entrada tem três linhas, cada uma com uma nota (número que pode ter ponto decimal).

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:**

```text
7
6
5
```

**Saída:**

```text
Média: 6.0
Situação: Aprovado
```

### Exemplo 2

**Entrada:**

```text
4
5
5
```

**Saída:**

```text
Média: 4.7
Situação: Reprovado
```

## Começo

Defina media(a, b, c) e situacao(nota) com return, leia as notas com input(), sem mensagem dentro dos parênteses, e mostre a média e a situação.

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
Média: 0.0
Situação: Reprovado
```

### Teste 2

**Entrada:**

```text
6
6
6
```

**Saída:**

```text
Média: 6.0
Situação: Aprovado
```

## Verificações

- define a função `media(a, b, c)`
- define a função `situacao(nota)`

# Qual é o erro?

A função abaixo deveria devolver o dobro, mas o programa dá `TypeError`. Explique o motivo e corrija.

```python
def dobro(n):
    print(n * 2)

x = dobro(4)
print(x + 1)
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
9
```

## Começo

```python
def dobro(n):
    print(n * 2)

x = dobro(4)
print(x + 1)
```

## Verificações

- usa `return`
- tem comentário

# Mini-projeto: Recibo com total

Escreva um programa que monte um recibo com total e desconto. `subtotal(quantidade, preco)` **devolve** a quantidade vezes o preço. `desconto(total, percentual)` **devolve** o valor do desconto. Dentro de `main()`, o programa lê o nome da loja, o número de itens, cada item (produto, quantidade e preço) e o percentual de desconto. Depois, mostra o recibo: cada linha, o total, o desconto e o valor a pagar.

## Entrada

A entrada tem, nesta ordem: a loja; o número de itens; para cada item, o produto, a quantidade (inteira) e o preço; e o percentual de desconto.

## Saída

A saída tem as perguntas, o recibo e as três linhas finais.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Padaria da Ana
3
Pão francês
6
0.75
Leite
1
5.8
Queijo
2
12.4
10
```

**Saída:**

```text
Loja: Padaria da Ana
Quantos itens? 3
Produto: Pão francês
Quantidade: 6
Preço: 0.75
Produto: Leite
Quantidade: 1
Preço: 5.8
Produto: Queijo
Quantidade: 2
Preço: 12.4
Desconto (%): 10
============================
Padaria da Ana
============================
6 x Pão francês: R$ 4.50
1 x Leite: R$ 5.80
2 x Queijo: R$ 24.80
----------------------------
Total: R$ 35.10
Desconto: R$ 3.51
A pagar: R$ 31.59
```

### Exemplo 2

**Entrada:**

```text
Café Central
1
Café
2
4.5
0
```

**Saída:**

```text
Loja: Café Central
Quantos itens? 1
Produto: Café
Quantidade: 2
Preço: 4.5
Desconto (%): 0
============================
Café Central
============================
2 x Café: R$ 9.00
----------------------------
Total: R$ 9.00
Desconto: R$ 0.00
A pagar: R$ 9.00
```

## Requisitos

1. `subtotal` e `desconto` usam `return`, e não `print`.
2. Os subtotais devolvidos são somados em uma variável (acumulador) para formar o total.
3. O valor a pagar é calculado (`total - desconto`), e não digitado.
4. `item(produto, quantidade, preco)` mostra a linha, e usa `subtotal`. Um comentário explica por que `item` mostra e `subtotal` devolve.
5. Em um comentário, mostre uma versão de `subtotal` escrita com `print` e explique por que o resultado dela não pode ser somado (devolve `None`).
6. `main()` guarda todas as etapas e é chamada uma vez, na última linha.
7. Cada função tem um comentário que diz o que ela devolve.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- A saída é igual ao exemplo, linha por linha.
- Um desconto de 0 funciona.
- Nenhuma função de cálculo usa `print`.
- Nada que ainda não foi ensinado foi usado (nada de `sum`).
