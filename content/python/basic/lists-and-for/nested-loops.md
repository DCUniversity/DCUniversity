# Um laço dentro de outro

O bloco de um `for` pode ter qualquer coisa, inclusive **outro `for`**. A cada volta do laço de fora, o laço de dentro roda inteiro.

```python
for i in range(2):
    for j in range(3):
        print(i, j)
```

:::output
0 0
0 1
0 2
1 0
1 1
1 2
:::

# Os dois laços

O laço de fora é o **externo** (variável `i`); o de dentro é o **interno** (variável `j`). Cada um tem seu bloco recuado.

```python
for i in range(2):
    for j in range(3):
        print(i, j)
```

1. O externo começa com `i = 0`
2. O interno roda todo, com `j = 0`, `1` e `2`
3. O externo avança para `i = 1`
4. O interno roda todo de novo

# Passo a passo

Observe: o `j` percorre todos os valores a cada novo valor de `i`. Quem muda mais devagar é o laço de fora.

```python
for i in range(2):
    for j in range(3):
        print(i, j)
```

```steps mode=highlight
1:
i=0

2:
i=0
j=0

3:
i=0
j=0

2:
i=0
j=1

3:
i=0
j=1

2:
i=0
j=2

3:
i=0
j=2

1:
i=1
j=2

2:
i=1
j=0

3:
i=1
j=0

2:
i=1
j=1

3:
i=1
j=1

2:
i=1
j=2

3:
i=1
j=2
```

# Quantas vezes o bloco roda

O bloco de dentro roda `vezes do externo × vezes do interno`. Aqui são `2 × 3 = 6` vezes, e o `print` mostra 6 linhas.

| Laço externo | Laço interno | Total |
|---|---|---|
| range(2) | range(3) | 6 |
| range(3) | range(3) | 9 |
| range(4) | range(5) | 20 |

# Uma tabuada completa

Com dois laços, a tabuada de vários números cabe em poucas linhas. O `i` e o `j` são os dois fatores.

```python
for i in range(1, 4):
    for j in range(1, 4):
        print(i, "x", j, "=", i * j)
```

:::output
1 x 1 = 1
1 x 2 = 2
1 x 3 = 3
2 x 1 = 2
2 x 2 = 4
2 x 3 = 6
3 x 1 = 3
3 x 2 = 6
3 x 3 = 9
:::

# Uma linha por vez

O `print` sempre pula de linha. Para montar uma linha com vários valores, o laço interno **constrói um texto**, e o laço externo o mostra.

```python
for i in range(1, 4):
    linha = ""
    for j in range(1, 4):
        linha = linha + str(i * j) + " "
    print(linha)
```

:::output
1 2 3 
2 4 6 
3 6 9 
:::

# Onde fica a variável da linha

A variável `linha` é zerada **dentro do laço externo**, antes do interno. Assim, cada linha começa vazia. Se ela ficasse antes do laço externo, as linhas se acumulariam.

:::callout{type="mistake"}
Colocar `linha = ""` fora do laço externo faz a linha 2 começar com o texto da linha 1.
:::

# Triângulo de asteriscos

Nem todo desenho precisa de dois laços. Um laço só já faz um triângulo, porque o `*` repete o texto.

```python
for linha in range(1, 4):
    print("*" * linha)
```

:::output
*
**
***
:::

# O laço interno pode depender do externo

O início ou o fim do `range` interno pode usar a variável do laço de fora. Assim o laço interno muda de tamanho a cada volta.

```python
for i in range(3):
    for j in range(i):
        print(i, j)
```

:::output
1 0
2 0
2 1
:::

# Passo a passo com o interno dependente

Quando `i` vale 0, `range(0)` é vazio e o interno não roda. Com `i = 1`, o interno roda uma vez. Com `i = 2`, roda duas.

| i | range(i) | Linhas |
|---|---|---|
| 0 | vazio | 0 |
| 1 | 0 | 1 |
| 2 | 0, 1 | 2 |

# Dois laços sobre duas listas

Percorrer uma lista dentro de outra forma **todas as combinações** entre os itens.

```python
cores = ["azul", "rosa"]
tamanhos = ["P", "M", "G"]
for cor in cores:
    for tamanho in tamanhos:
        print(cor, tamanho)
```

:::output
azul P
azul M
azul G
rosa P
rosa M
rosa G
:::

# Cada par uma vez

Para formar os pares entre os itens de uma única lista, o interno começa **depois** do externo: `range(i + 1, len(...))`. Assim ninguém joga contra si mesmo, e cada par aparece uma vez.

```python
times = ["Azul", "Verde", "Rosa"]
for i in range(len(times)):
    for j in range(i + 1, len(times)):
        print(times[i], "x", times[j])
```

:::output
Azul x Verde
Azul x Rosa
Verde x Rosa
:::

# Por que i + 1

Com `j` começando em 0, o `Azul` jogaria contra si mesmo, e o par "Verde x Azul" apareceria depois de "Azul x Verde".

```python
for i in range(len(times)):
    for j in range(len(times)):
        print(times[i], "x", times[j])
```

:::callout{type="note"}
Com 3 times, esta versão mostra 9 linhas: 3 jogos de um time contra si mesmo e 6 pares repetidos ao contrário.
:::

# Break dentro de dois laços

O `break` sai só do laço **em que está**. O externo continua com a próxima volta.

```python
for i in range(3):
    for j in range(3):
        if j == i:
            break
        print(i, j)
```

:::output
1 0
2 0
2 1
:::

# O que vimos

- Um `for` dentro de outro roda o interno inteiro a cada volta do externo
- O total é o número de voltas do externo vezes as do interno
- Para uma linha de uma tabela, o interno monta um texto e o externo o mostra
- O `range` interno pode usar a variável do externo
- `range(i + 1, len(...))` forma cada par uma vez
- O `break` sai apenas do laço onde está
