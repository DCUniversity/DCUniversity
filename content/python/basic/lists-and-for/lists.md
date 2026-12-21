# Muitos valores, uma variável

Imagine guardar os nomes de três pessoas na fila. Com o que já sabemos, precisamos de uma variável para cada uma. E se forem cem?

```python
pessoa1 = "Ana"
pessoa2 = "Bia"
pessoa3 = "Caio"
```

# Uma lista guarda vários valores

Uma **lista** guarda vários valores em uma única variável. Ela é escrita entre colchetes, com os itens separados por vírgula.

```python
fila = ["Ana", "Bia", "Caio"]
print(fila)
```

:::output
['Ana', 'Bia', 'Caio']
:::

# A lista como uma fileira de caixas

Cada item fica em uma posição, e as posições são numeradas. A primeira posição é a **0**, não a 1.

```list
fila=['Ana', 'Bia', 'Caio']
```

# Pegando um item pelo índice

O número da posição se chama **índice**. Para pegar um item, escreva a lista e o índice entre colchetes.

```python
fila = ["Ana", "Bia", "Caio"]
print(fila[0])
print(fila[1])
```

:::output
Ana
Bia
:::

# Passo a passo com marcação

O índice 0 é o primeiro item, o 1 é o segundo e o 2 é o terceiro. Veja qual caixa cada índice escolhe.

```list
fila=['Ana', 'Bia', 'Caio']
mark=[0]

fila=['Ana', 'Bia', 'Caio']
mark=[1]

fila=['Ana', 'Bia', 'Caio']
mark=[2]
```

# Índice negativo

Um índice negativo conta a partir do fim: `-1` é o último item, `-2` o penúltimo. É útil quando não sabemos o tamanho da lista.

```python
fila = ["Ana", "Bia", "Caio"]
print(fila[-1])
print(fila[-2])
```

:::output
Caio
Bia
:::

```list
fila=['Ana', 'Bia', 'Caio']
mark=[-1]

fila=['Ana', 'Bia', 'Caio']
mark=[-2]
```

# Quantos itens: len

A função `len()` devolve quantos itens a lista tem. O último índice é sempre `len(lista) - 1`.

```python
fila = ["Ana", "Bia", "Caio"]
print(len(fila))
print(fila[len(fila) - 1])
```

:::output
3
Caio
:::

# Trocando um item

Atribuir a um índice troca o item naquela posição. A lista continua com o mesmo tamanho.

```python
fila = ["Ana", "Bia", "Caio"]
fila[1] = "Davi"
print(fila)
```

:::output
['Ana', 'Davi', 'Caio']
:::

```list
fila=['Ana', 'Bia', 'Caio']
mark=[1]

fila=['Ana', 'Davi', 'Caio']
mark=[1]
```

# Acrescentando um item: append

O `append()` coloca um item novo **no fim** da lista. A lista cresce uma posição.

```python
fila = ["Ana", "Bia", "Caio"]
fila.append("Eva")
print(fila)
print(len(fila))
```

:::output
['Ana', 'Bia', 'Caio', 'Eva']
4
:::

```list
fila=['Ana', 'Bia', 'Caio']

fila=['Ana', 'Bia', 'Caio', 'Eva']
mark=[3]
```

# Uma lista começa vazia

Uma lista pode começar vazia, com `[]`, e ir recebendo itens com `append()`.

```python
lista = []
print(lista, len(lista))
lista.append(5)
lista.append(8)
print(lista, len(lista))
```

:::output
[] 0
[5, 8] 2
:::

# Tipos misturados

Uma lista pode guardar valores de tipos diferentes. Mas, na prática, listas de um tipo só são mais fáceis de usar.

```python
ficha = ["Ana", 20, 1.7, True]
print(ficha)
```

:::output
['Ana', 20, 1.7, True]
:::

# Passando do fim: IndexError

Pedir um índice que não existe dá erro. Uma lista de 3 itens tem os índices 0, 1 e 2, e o `3` não existe.

```python
nomes = ["Ana", "Bia", "Caio"]
print(nomes[3])
```

:::output
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    print(nomes[3])
          ~~~~~^^^
IndexError: list index out of range
:::

# Lendo o IndexError

`IndexError` quer dizer "erro de índice". A mensagem diz que o índice está fora do alcance da lista. A causa quase sempre é uma destas.

1. Contar a partir de 1, e não de 0
2. Usar `len(lista)` como índice, em vez de `len(lista) - 1`
3. Pedir um item de uma lista vazia

:::callout{type="mistake"}
`fila[len(fila)]` sempre dá erro. O último índice é `len(fila) - 1`, ou simplesmente `-1`.
:::

# O que vimos

- Uma lista guarda vários valores em uma variável: `[1, 2, 3]`
- Os itens têm índices que começam em 0
- `lista[-1]` é o último item
- `len(lista)` é o número de itens
- `lista[i] = valor` troca um item
- `lista.append(valor)` acrescenta um item no fim
- `IndexError`: o índice não existe na lista
