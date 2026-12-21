# Repetir um número de vezes

Com o `while`, repetir 3 vezes exige um contador, uma condição e um aumento. Com o `for`, dá para pedir os números prontos.

```python
for i in range(3):
    print("Oi")
```

:::output
Oi
Oi
Oi
:::

# range(n) cria uma sequência de números

`range(3)` entrega os números **0, 1 e 2**: começa em 0 e para **antes** do 3. O `for` percorre esses números, como percorria os itens de uma lista.

```python
for i in range(3):
    print(i)
```

:::output
0
1
2
:::

# Passo a passo

A variável `i` guarda um número de cada vez, e o bloco roda uma vez por número.

```python
for i in range(3):
    print(i)
print("Fim")
```

```steps mode=highlight
1:
i=0

2:
i=0

1:
i=1

2:
i=1

1:
i=2

2:
i=2

3:
i=2
```

# O fim não entra

`range(5)` tem 5 números, de 0 a 4. A quantidade de números é sempre o valor do `range`, e o último número é um a menos.

| Chamada | Números |
|---|---|
| range(1) | 0 |
| range(3) | 0, 1, 2 |
| range(5) | 0, 1, 2, 3, 4 |

# Escolhendo o começo: range(início, fim)

Com dois valores, o primeiro é onde começa e o segundo é onde para, **sem incluí-lo**.

```python
for i in range(1, 4):
    print(i)
```

:::output
1
2
3
:::

:::callout{type="tip"}
`range(1, 4)` tem `4 - 1 = 3` números. O fim menos o início dá a quantidade.
:::

# Contando de 1 até n

Para contar de 1 até o número que a pessoa digitou, o fim é `n + 1`, porque o fim não entra.

```python
n = int(input("Até quanto? "))
for i in range(1, n + 1):
    print(i)
```

:::output
Até quanto? 4
1
2
3
4
:::

# Escolhendo o passo: range(início, fim, passo)

Com três valores, o último é o **passo**: de quanto em quanto os números andam.

```python
for i in range(0, 10, 3):
    print(i)
```

:::output
0
3
6
9
:::

# Passo negativo

Um passo negativo conta para trás. O início deve ser **maior** que o fim, e o fim continua sem entrar.

```python
for i in range(5, 0, -2):
    print(i)
```

:::output
5
3
1
:::

# Quando não há números

Se o início já passou do fim (com passo positivo), o `range` é vazio e o bloco não roda. Não há erro.

```python
for i in range(5, 2):
    print(i)
print("Fim")
```

:::output
Fim
:::

# Passo zero dá erro

O passo não pode ser 0: o `range` nunca sairia do lugar.

```python
for i in range(0, 5, 0):
    print(i)
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    for i in range(0, 5, 0):
             ~~~~~^^^^^^^^^
ValueError: range() arg 3 must not be zero
:::

# Só números inteiros

O `range` não aceita `float`. Converta com `int()` antes.

```python
for i in range(3.5):
    print(i)
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    for i in range(3.5):
             ~~~~~^^^^^
TypeError: 'float' object cannot be interpreted as an integer
:::

# range com len: percorrer os índices

Às vezes precisamos da **posição** do item, e não só do item. O `range(len(lista))` entrega os índices, de 0 até o último.

```python
nomes = ["Ana", "Bia", "Caio"]
for i in range(len(nomes)):
    print(i, nomes[i])
```

:::output
0 Ana
1 Bia
2 Caio
:::

# Passo a passo com índices

A cada volta, `i` é um índice, e `nomes[i]` é o item daquela posição.

```list
nomes=['Ana', 'Bia', 'Caio']
mark=[0]

nomes=['Ana', 'Bia', 'Caio']
mark=[1]

nomes=['Ana', 'Bia', 'Caio']
mark=[2]
```

# for item ou for índice?

Se só importa o item, use `for item in lista`. Se importa a posição, ou se é preciso mudar a lista, use `range(len(lista))`.

```python
nomes = ["Ana", "Bia", "Caio"]
for i in range(len(nomes)):
    nomes[i] = nomes[i] + "!"
print(nomes)
```

:::output
['Ana!', 'Bia!', 'Caio!']
:::

# Cuidado com o len

O `range(len(nomes) + 1)` passa um índice do fim da lista. É o mesmo erro de contar um a mais que vimos no `while`.

```python
nomes = ["Ana", "Bia", "Caio"]
for i in range(len(nomes) + 1):
    print(nomes[i])
```

:::output
Ana
Bia
Caio
Traceback (most recent call last):
  File "programa.py", line 3, in <module>
    print(nomes[i])
          ~~~~~^^^
IndexError: list index out of range
:::

# Um passo de dois pela lista

Com `range(0, len(lista), 2)`, o laço visita os índices 0, 2, 4 e assim por diante. É assim que se formam pares.

```python
nomes = ["Ana", "Bia", "Caio", "Davi"]
for i in range(0, len(nomes), 2):
    print(nomes[i], "e", nomes[i + 1])
```

:::output
Ana e Bia
Caio e Davi
:::

# Uma lista com número ímpar de itens

Com 5 nomes, o último índice visitado é 4, e `nomes[5]` não existe. Antes de pegar o par, o programa precisa conferir.

```python
nomes = ["Ana", "Bia", "Caio", "Davi", "Eva"]
for i in range(0, len(nomes), 2):
    if i + 1 < len(nomes):
        print(nomes[i], "e", nomes[i + 1])
    else:
        print(nomes[i], "sem dupla")
```

:::output
Ana e Bia
Caio e Davi
Eva sem dupla
:::

# O que vimos

- `range(n)` vai de 0 até n - 1
- `range(início, fim)` começa no início e para antes do fim
- `range(início, fim, passo)` anda de passo em passo; o passo pode ser negativo, mas não zero
- O fim nunca entra, e a quantidade de números é o fim menos o início
- `range(len(lista))` dá os índices da lista
- Use `for item in lista` quando só importa o item, e `range` quando importa a posição
- Um `range` vazio não executa o bloco
