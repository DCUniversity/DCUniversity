# Passar por cada item

Para mostrar todos os itens de uma lista, dá para escrever um `print` para cada índice. Mas isso não serve para uma lista de cem itens, nem para uma que muda de tamanho.

```python
nomes = ["Ana", "Bia", "Caio"]
print(nomes[0])
print(nomes[1])
print(nomes[2])
```

:::output
Ana
Bia
Caio
:::

# O for percorre a lista

O `for` ("para cada") repete um bloco **uma vez para cada item** da lista. O resultado é o mesmo, e o código não muda se a lista tiver 3 ou 300 itens.

```python
nomes = ["Ana", "Bia", "Caio"]
for nome in nomes:
    print(nome)
```

:::output
Ana
Bia
Caio
:::

# As partes do for

Como no `while`, há dois pontos e um bloco recuado. A diferença é que o próprio `for` cuida de passar de um item para o próximo.

```python
for nome in nomes:
    print(nome)
```

1. A palavra `for`, o nome da variável do laço (`nome`) e a palavra `in`
2. A lista que será percorrida (`nomes`)
3. Os dois pontos no fim da linha
4. O bloco recuado, que roda uma vez por item

# A variável do laço

A variável do laço **recebe um item de cada vez**. Na primeira volta, `nome` vale "Ana"; na segunda, "Bia"; na terceira, "Caio".

```python
nomes = ["Ana", "Bia", "Caio"]
for nome in nomes:
    print(nome)
```

```steps mode=highlight
1:
nomes=['Ana', 'Bia', 'Caio']

2:
nomes=['Ana', 'Bia', 'Caio']
nome='Ana'

3:
nomes=['Ana', 'Bia', 'Caio']
nome='Ana'

2:
nomes=['Ana', 'Bia', 'Caio']
nome='Bia'

3:
nomes=['Ana', 'Bia', 'Caio']
nome='Bia'

2:
nomes=['Ana', 'Bia', 'Caio']
nome='Caio'

3:
nomes=['Ana', 'Bia', 'Caio']
nome='Caio'
```

# O nome da variável é escolha sua

O nome depois do `for` é uma variável como qualquer outra. Escolha um nome que explique o que ela guarda: no singular, quando a lista está no plural.

```python
notas = [7, 4, 9]
for nota in notas:
    print("Nota:", nota)
```

:::output
Nota: 7
Nota: 4
Nota: 9
:::

# Fazendo uma conta com cada item

Dentro do bloco, a variável do laço é um valor comum. Aqui, cada nota é dobrada.

```python
notas = [7, 4, 9]
for nota in notas:
    print(nota * 2)
```

:::output
14
8
18
:::

# O acumulador com for

O acumulador que já conhecemos funciona igual. Antes do laço, a soma começa em 0; a cada volta, soma o item atual.

```python
notas = [7, 4, 9]
soma = 0
for nota in notas:
    soma = soma + nota
print(soma)
```

```steps mode=highlight
1:
notas=[7, 4, 9]

2:
notas=[7, 4, 9]
soma=0

3:
notas=[7, 4, 9]
soma=0
nota=7

4:
notas=[7, 4, 9]
soma=7
nota=7

3:
notas=[7, 4, 9]
soma=7
nota=4

4:
notas=[7, 4, 9]
soma=11
nota=4

3:
notas=[7, 4, 9]
soma=11
nota=9

4:
notas=[7, 4, 9]
soma=20
nota=9

5:
notas=[7, 4, 9]
soma=20
nota=9
```

:::output
20
:::

# for com if

Um `if` dentro do `for` decide o que fazer com cada item. Este programa conta quantas notas são 6 ou mais.

```python
notas = [7, 4, 9, 5, 6]
aprovadas = 0
for nota in notas:
    if nota >= 6:
        aprovadas = aprovadas + 1
print(aprovadas)
```

:::output
3
:::

# O mesmo laço com while

O `for` faz o trabalho de três linhas do `while`: o índice, o teste do fim e o aumento do índice. Compare as duas versões.

```python
notas = [7, 4, 9]
i = 0
while i < len(notas):
    print(notas[i])
    i = i + 1
```

```python
notas = [7, 4, 9]
for nota in notas:
    print(nota)
```

:::output
7
4
9
:::

# Quando usar cada um

Use o `for` quando há uma lista para percorrer do começo ao fim. Use o `while` quando a repetição depende de uma condição, como "até a pessoa digitar -1".

:::callout{type="tip"}
Com o `for`, não há contador para esquecer de aumentar. Por isso ele não cai em laço infinito.
:::

# Uma lista vazia

Se a lista está vazia, o bloco não roda nenhuma vez, e o programa segue sem erro.

```python
notas = []
for nota in notas:
    print("Nunca aparece")
print("Fim")
```

:::output
Fim
:::

# Não mexa na lista enquanto percorre

Acrescentar itens a uma lista **dentro** do `for` que a percorre é uma má ideia: o laço pode não terminar nunca. Para criar uma lista nova a partir de outra, use uma lista separada.

```python
notas = [7, 4, 9]
altas = []
for nota in notas:
    if nota >= 6:
        altas.append(nota)
print(altas)
```

:::output
[7, 9]
:::

# O que vimos

- `for item in lista:` repete o bloco para cada item
- A variável do laço guarda um item de cada vez
- O acumulador e o contador funcionam dentro do `for`
- O `for` faz sozinho o que o `while` faz com um índice
- Uma lista vazia não executa o bloco
- Para montar outra lista, use `append()` em uma lista separada
