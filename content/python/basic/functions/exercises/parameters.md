# Saudação personalizada

Escreva um programa que defina a função `saudar(nome)`, que mostra "Olá, " e o nome, e a chame para dois nomes lidos do teclado.

## Entrada

A entrada tem duas linhas, cada uma com um nome.

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Ana
Bia
```

**Saída:**

```text
Olá, Ana
Olá, Bia
```

## Começo

Defina saudar(nome) e chame-a para dois nomes lidos com input(), sem mensagem dentro dos parênteses.

## Testes

### Teste 1

**Entrada:**

```text
Maria Clara
Zé
```

**Saída:**

```text
Olá, Maria Clara
Olá, Zé
```

## Verificações

- define a função `saudar(nome)`

# Retângulo

Escreva um programa que defina a função `retangulo(base, altura)`, que mostra a área e o perímetro do retângulo, nas linhas "Área: " e "Perímetro: ", e a chame para a base e a altura lidas do teclado (números inteiros).

## Entrada

A entrada tem duas linhas: a base e a altura.

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:**

```text
4
3
```

**Saída:**

```text
Área: 12
Perímetro: 14
```

### Exemplo 2

**Entrada:**

```text
5
5
```

**Saída:**

```text
Área: 25
Perímetro: 20
```

## Começo

Defina retangulo(base, altura) e chame-a com a base e a altura lidas com input(), sem mensagem dentro dos parênteses.

## Testes

### Teste 1

**Entrada:**

```text
1
1
```

**Saída:**

```text
Área: 1
Perímetro: 4
```

### Teste 2

**Entrada:**

```text
10
2
```

**Saída:**

```text
Área: 20
Perímetro: 24
```

## Verificações

- define a função `retangulo(base, altura)`

# Moldura

Escreva um programa que defina a função `moldura(texto, simbolo)`, que mostra o texto entre duas linhas do símbolo, cada uma com o mesmo tamanho do texto. O programa lê o texto e o símbolo.

## Entrada

A entrada tem duas linhas: o texto e o símbolo (um caractere).

## Saída

A saída tem três linhas.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Python
*
```

**Saída:**

```text
******
Python
******
```

### Exemplo 2

**Entrada:**

```text
Oi
#
```

**Saída:**

```text
##
Oi
##
```

## Começo

Defina moldura(texto, simbolo) e chame-a com o texto e o símbolo lidos com input(), sem mensagem dentro dos parênteses.

## Testes

### Teste 1

**Entrada:**

```text
a
-
```

**Saída:**

```text
-
a
-
```

### Teste 2

**Entrada:**

```text
Bom dia
=
```

**Saída:**

```text
=======
Bom dia
=======
```

## Verificações

- define a função `moldura(texto, simbolo)`

# Tabuada por função

Escreva um programa que defina a função `tabuada(numero)`, que mostra a tabuada do número de 1 a 5, no formato `3 x 1 = 3`. O programa lê um número inteiro e chama a função.

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

A saída tem cinco linhas.

## Exemplos

### Exemplo 1

**Entrada:** 3

**Saída:**

```text
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
3 x 4 = 12
3 x 5 = 15
```

## Começo

Defina tabuada(numero) e chame-a com o número lido com input(), sem mensagem dentro dos parênteses.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
0 x 1 = 0
0 x 2 = 0
0 x 3 = 0
0 x 4 = 0
0 x 5 = 0
```

### Teste 2

**Entrada:** -2

**Saída:**

```text
-2 x 1 = -2
-2 x 2 = -4
-2 x 3 = -6
-2 x 4 = -8
-2 x 5 = -10
```

## Verificações

- define a função `tabuada(numero)`

# Qual é o erro?

O programa abaixo deveria mostrar "Ana tem 20 anos", mas mostra outra coisa. Explique o motivo e corrija a chamada.

```python
def apresentar(nome, idade):
    print(f"{nome} tem {idade} anos")

apresentar(20, "Ana")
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
Ana tem 20 anos
```

## Começo

```python
def apresentar(nome, idade):
    print(f"{nome} tem {idade} anos")

apresentar(20, "Ana")
```

## Verificações

- tem comentário

# Mini-projeto: Recibo com parâmetros

Refaça o recibo da lanchonete com funções que recebem parâmetros. `separador(simbolo, tamanho)` mostra uma linha de qualquer símbolo e tamanho. `cabecalho(nome_loja)` mostra o nome da loja entre duas linhas de `=`. `item(produto, quantidade, preco)` mostra uma linha com o subtotal (quantidade vezes preço). O programa mostra um recibo com quatro itens e um segundo recibo para outra loja, com as mesmas funções.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem os dois recibos, separados por uma linha em branco.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
============================
LANCHONETE DO ZÉ
============================
1 x Pão de queijo: R$ 4.50
2 x Suco de laranja: R$ 14.00
1 x Café: R$ 3.25
4 x Brigadeiro: R$ 10.00
----------------------------

============================
PADARIA DA ANA
============================
6 x Pão francês: R$ 4.50
1 x Leite: R$ 5.80
2 x Queijo: R$ 24.80
1 x Café: R$ 9.00
----------------------------
```

## Requisitos

1. `item` é chamada pelo menos quatro vezes por recibo, com argumentos diferentes.
2. `separador` é chamada com pelo menos dois símbolos diferentes (`=` e `-`).
3. `cabecalho` recebe o nome da loja, e os dois recibos usam nomes diferentes.
4. O subtotal é calculado dentro de `item`, com f-string e `:.2f`.
5. Em um comentário, escreva uma chamada de `item` com os argumentos **fora de ordem** e diga o que ela mostraria.
6. Cada função tem um comentário que explica seus parâmetros.

## Antes de enviar

- O programa roda sem erro.
- A saída é igual ao exemplo, linha por linha.
- Trocar o nome de uma loja muda só o cabeçalho daquele recibo.
- Nada que ainda não foi ensinado foi usado (nada de `return`).
