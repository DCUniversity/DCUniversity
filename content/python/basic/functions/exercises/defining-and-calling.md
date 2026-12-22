# Minha primeira função

Escreva um programa que defina uma função `boas_vindas()`, que mostra as duas linhas "Bem-vindo ao curso!" e "Vamos aprender Python." O programa chama a função uma vez.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Bem-vindo ao curso!
Vamos aprender Python.
```

## Começo

Defina a função boas_vindas() com os dois print e chame-a uma vez.

## Verificações

- define a função `boas_vindas()`
- usa `boas_vindas()` exatamente 1 vez

# Chamando três vezes

Escreva um programa com uma função `linha()` que mostra uma linha de 10 sinais `-`. O programa mostra a linha, o texto "Menu", a linha, o texto "Fim" e a linha, nesta ordem, usando a função nas três linhas.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem cinco linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
----------
Menu
----------
Fim
----------
```

## Começo

Defina a função linha() e use-a nas três linhas de sinais.

## Verificações

- define a função `linha()`
- usa `linha()` exatamente 3 vezes

# Antes de chamar

Escreva um programa com uma função `parabens()`, que mostra "Parabéns!", e outra função `festa()`, que chama `parabens()` duas vezes e mostra "Bom dia!" depois. O programa chama só `festa()`.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem três linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Parabéns!
Parabéns!
Bom dia!
```

As duas funções precisam estar definidas **antes** da chamada a `festa()`.

## Começo

Defina parabens() e festa(), e chame só festa().

## Verificações

- define a função `parabens()`
- define a função `festa()`
- usa `festa()` exatamente 1 vez

# Qual é a ordem?

Sem rodar o programa, diga o que ele mostra e em que ordem. Depois, escreva-o e confira.

```python
def a():
    print("A")

def b():
    print("B")
    a()

print("1")
b()
print("2")
```

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída do programa.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
1
B
A
2
```

# Qual é o erro?

O programa abaixo deveria mostrar "Olá!", mas não mostra nada. Descubra por quê e corrija.

```python
def saudacao():
    print("Olá!")

saudacao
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
Olá!
```

## Começo

```python
def saudacao():
    print("Olá!")

saudacao
```

# Mini-projeto: Recibo da lanchonete

Escreva um programa que mostre dois recibos de uma lanchonete, usando funções sem parâmetros. O programa tem as funções `separador()`, `cabecalho()`, `itens()` e `rodape()`. O primeiro recibo e o segundo são iguais, e uma linha em branco os separa. Se uma função mudar, os dois recibos mudam.

## Entrada

Este programa não lê nada do teclado. O recibo é um texto fixo.

## Saída

A saída tem os dois recibos, separados por uma linha em branco.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
========================
LANCHONETE DO ZÉ
========================
1 x Pão de queijo
2 x Suco de laranja
1 x Café
========================
Obrigado pela visita!

========================
LANCHONETE DO ZÉ
========================
1 x Pão de queijo
2 x Suco de laranja
1 x Café
========================
Obrigado pela visita!
```

## Requisitos

1. `cabecalho()`, `itens()` e `rodape()` não têm parâmetros, e nenhuma delas lê do teclado.
2. `separador()` mostra uma linha de 24 sinais `=` e é chamada pelo menos três vezes: pelas outras funções.
3. Todas as funções são definidas antes da primeira chamada.
4. Cada recibo é montado chamando `cabecalho()`, `itens()` e `rodape()`, nesta ordem.
5. A linha em branco entre os recibos é um `print()` vazio.
6. Cada função tem um comentário que diz o que ela faz.

## Antes de enviar

- O programa roda sem erro.
- A saída é igual ao exemplo, linha por linha.
- Mudar o nome da lanchonete em **um só lugar** muda os dois recibos.
- Nada que ainda não foi ensinado foi usado (nada de parâmetros nem de `return`).
