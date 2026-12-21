# Contas no Python

O Python faz contas. Começamos pelas três mais conhecidas: soma, subtração e multiplicação.

```python
print(7 + 2)
print(7 - 2)
print(7 * 2)
```

:::output
9
5
14
:::

# Dividindo com /

A divisão usa o `/`. Ela dá um resultado com ponto decimal, mesmo quando a divisão é exata.

```python
print(7 / 2)
print(8 / 2)
```

:::output
3.5
4.0
:::

# A divisão sempre dá float

Repare que `8 / 2` deu `4.0`, e não `4`. A divisão com `/` sempre devolve um `float`.

```python
print(type(8 / 2))
```

:::output
<class 'float'>
:::

# Divisão inteira com //

O `//` divide e fica só com a parte inteira do resultado.

```python
print(7 // 2)
```

:::output
3
:::

# O resto com %

O `%` dá o **resto** da divisão. Em `7 // 2` o resultado é 3, e sobra 1.

```python
print(7 % 2)
```

:::output
1
:::

# Elevando a uma potência com **

O `**` eleva um número a uma potência: `2 ** 3` é 2 vezes 2 vezes 2.

```python
print(2 ** 3)
```

:::output
8
:::

# Os operadores juntos

| Operador | O que faz | Exemplo | Resultado |
|----------|-----------|---------|-----------|
| `+` | soma | `7 + 2` | 9 |
| `-` | subtrai | `7 - 2` | 5 |
| `*` | multiplica | `7 * 2` | 14 |
| `/` | divide | `7 / 2` | 3.5 |
| `//` | divisão inteira | `7 // 2` | 3 |
| `%` | resto | `7 % 2` | 1 |
| `**` | potência | `2 ** 3` | 8 |

# Dividindo 7 fatias de pizza entre 3 pessoas

Os três operadores de divisão respondem a perguntas diferentes.

```python
print(7 / 3)
print(7 // 3)
print(7 % 3)
```

:::output
2.3333333333333335
2
1
:::

# O que cada resultado diz

Cada pessoa fica com 2 fatias inteiras, e sobra 1 fatia. Em decimal, cada uma ficaria com cerca de 2,33.

```python
fatias = 7
pessoas = 3
print(fatias // pessoas)
print(fatias % pessoas)
```

:::output
2
1
:::

# Juntando int e float

Quando uma conta mistura um `int` e um `float`, o resultado é um `float`.

```python
print(2 + 1.5)
print(2 * 1.5)
print(type(2 * 1.5))
```

:::output
3.5
3.0
<class 'float'>
:::

# Variáveis nas contas

Podemos usar variáveis no lugar dos números. O Python troca cada nome pelo valor guardado.

```python
preco = 4.5
quantidade = 3
print(preco * quantidade)
```

```steps mode=highlight
1:
preco=4.5

2:
preco=4.5
quantidade=3

3:
preco=4.5
quantidade=3
```

:::output
13.5
:::

# Qual conta vem primeiro?

Veja esta conta. Duas respostas parecem possíveis.

```python
print(2 + 3 * 4)
```

:::output
14
:::

# A multiplicação vem antes da soma

O Python segue a ordem da matemática: primeiro `*`, `/`, `//` e `%`, e depois `+` e `-`. Por isso `3 * 4` é calculado antes.

```python
print(2 + 3 * 4)
```

# Parênteses mandam na ordem

O que está entre parênteses é calculado primeiro.

```python
print((2 + 3) * 4)
```

:::output
20
:::

# Mesma prioridade: da esquerda para a direita

Quando dois operadores têm a mesma prioridade, o Python começa pela esquerda.

```python
print(10 - 4 - 3)
print(100 / 10 / 5)
```

:::output
3
2.0
:::

# Uma questão de ordem

O `**` vem antes da multiplicação.

```python
print(2 * 3 ** 2)
print((2 * 3) ** 2)
```

:::output
18
36
:::

# Dividindo por zero

Dividir por zero não tem resultado, nem na matemática. O Python mostra um erro.

```python
print(5 / 0)
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    print(5 / 0)
          ~~^~~
ZeroDivisionError: division by zero
:::

# Lendo o ZeroDivisionError

O nome do erro já diz tudo: erro de divisão por zero. O mesmo vale para `//` e para `%`.

:::callout{type="tip"}
Quando uma divisão dá `ZeroDivisionError`, olhe o número depois do `/`, do `//` ou do `%`. Ele é zero.
:::

# O que vimos

- `+`, `-` e `*` fazem as três contas básicas
- `/` divide e sempre dá `float`
- `//` dá a parte inteira da divisão, e `%` dá o resto
- `**` eleva a uma potência
- Juntar `int` e `float` dá `float`
- A ordem: `**`, depois `*` `/` `//` `%`, depois `+` `-`; parênteses mandam
- Dividir por zero dá `ZeroDivisionError`
