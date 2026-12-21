# Receitas para listas

Quase todo problema com listas usa uma destas receitas: somar, contar, procurar, achar o maior e o menor, e montar uma lista nova. Todas usam um `for` e uma variável criada **antes** do laço.

# Somar os itens

O acumulador começa em 0 e recebe cada item. No fim, tem a soma. A média é a soma dividida por `len()`.

```python
gastos = [20, 35, 15]
total = 0
for gasto in gastos:
    total = total + gasto
print("Total:", total)
print("Média:", total / len(gastos))
```

:::output
Total: 70
Média: 23.333333333333332
:::

# Contar os que cumprem uma regra

O contador começa em 0 e sobe 1 quando o item cumpre a regra. É o mesmo padrão de antes, agora com um `if` dentro do `for`.

```python
gastos = [20, 35, 15, 50]
caros = 0
for gasto in gastos:
    if gasto > 30:
        caros = caros + 1
print(caros)
```

:::output
2
:::

# Perguntar se um valor está na lista: in

O operador `in` responde `True` ou `False`: o valor está na lista?

```python
notas = [7, 4, 9, 5]
print(9 in notas)
print(8 in notas)
print(8 not in notas)
```

:::output
True
False
True
:::

# Procurar com for

O `in` diz **se** o valor está lá. Para saber **onde**, é preciso percorrer os índices. Começamos com `-1`, que quer dizer "ainda não achei".

```python
notas = [7, 4, 9, 5]
posicao = -1
for i in range(len(notas)):
    if notas[i] == 9:
        posicao = i
print(posicao)
```

:::output
2
:::

# Procurar passo a passo

A posição só muda quando o `if` é verdadeiro. Se o valor não existe, o `-1` continua até o fim.

```python
notas = [7, 4, 9, 5]
posicao = -1
for i in range(len(notas)):
    if notas[i] == 9:
        posicao = i
print(posicao)
```

```steps mode=highlight
1:
notas=[7, 4, 9, 5]

2:
notas=[7, 4, 9, 5]
posicao=-1

3:
notas=[7, 4, 9, 5]
posicao=-1
i=0

4:
notas=[7, 4, 9, 5]
posicao=-1
i=0

3:
notas=[7, 4, 9, 5]
posicao=-1
i=1

4:
notas=[7, 4, 9, 5]
posicao=-1
i=1

3:
notas=[7, 4, 9, 5]
posicao=-1
i=2

4:
notas=[7, 4, 9, 5]
posicao=-1
i=2

5:
notas=[7, 4, 9, 5]
posicao=2
i=2

3:
notas=[7, 4, 9, 5]
posicao=2
i=3

4:
notas=[7, 4, 9, 5]
posicao=2
i=3

6:
notas=[7, 4, 9, 5]
posicao=2
i=3
```

# O maior valor

Comece achando que o maior é o **primeiro** item. A cada item, se ele for maior que o maior atual, ele passa a ser o maior.

```python
notas = [7, 4, 9, 5]
maior = notas[0]
for nota in notas:
    if nota > maior:
        maior = nota
print(maior)
```

:::output
9
:::

# O maior valor passo a passo

O `maior` só muda quando aparece um item maior que ele.

```python
notas = [7, 4, 9, 5]
maior = notas[0]
for nota in notas:
    if nota > maior:
        maior = nota
```

```steps mode=highlight
1:
notas=[7, 4, 9, 5]

2:
notas=[7, 4, 9, 5]
maior=7

3:
notas=[7, 4, 9, 5]
maior=7
nota=7

4:
notas=[7, 4, 9, 5]
maior=7
nota=7

3:
notas=[7, 4, 9, 5]
maior=7
nota=4

4:
notas=[7, 4, 9, 5]
maior=7
nota=4

3:
notas=[7, 4, 9, 5]
maior=7
nota=9

4:
notas=[7, 4, 9, 5]
maior=7
nota=9

5:
notas=[7, 4, 9, 5]
maior=9
nota=9

3:
notas=[7, 4, 9, 5]
maior=9
nota=5

4:
notas=[7, 4, 9, 5]
maior=9
nota=5
```

# Por que começar no primeiro item

Começar em `0` parece natural, mas falha se todos os valores forem negativos: o 0 nunca seria superado, e o programa responderia 0, que nem está na lista.

```python
temperaturas = [-5, -2, -8]
maior = 0
for t in temperaturas:
    if t > maior:
        maior = t
print(maior)
```

:::output
0
:::

:::callout{type="mistake"}
O maior valor desta lista é -2, e não 0. Comece com `maior = temperaturas[0]`.
:::

# O menor valor e a posição

O menor é igual ao maior, com `<`. Para guardar também a posição, use `range(len(...))` e guarde o índice quando o valor mudar.

```python
notas = [7, 4, 9, 5]
menor = notas[0]
posicao = 0
for i in range(len(notas)):
    if notas[i] < menor:
        menor = notas[i]
        posicao = i
print(menor, posicao)
```

:::output
4 1
:::

# Montar uma lista nova

Para guardar só alguns itens, comece com uma lista vazia e use `append()` quando o item cumprir a regra.

```python
gastos = [20, 35, 15, 50]
caros = []
for gasto in gastos:
    if gasto > 30:
        caros.append(gasto)
print(caros)
```

:::output
[35, 50]
:::

```list
caros=[]

caros=[35]
mark=[0]

caros=[35, 50]
mark=[1]
```

# Guardar o dia, e não o valor

Em vez do valor, dá para guardar a posição. Os dias contam a partir de 1, então o dia é `i + 1`.

```python
gastos = [20, 35, 15, 50]
dias_caros = []
for i in range(len(gastos)):
    if gastos[i] > 30:
        dias_caros.append(i + 1)
print(dias_caros)
```

:::output
[2, 4]
:::

# Lista vazia: cuidado

`notas[0]` em uma lista vazia dá `IndexError`. Se a lista pode estar vazia, confira o tamanho antes de usar o primeiro item.

```python
notas = []
if len(notas) > 0:
    maior = notas[0]
    print(maior)
else:
    print("Sem notas")
```

:::output
Sem notas
:::

# Qual receita usar

| Quero saber | Receita |
|---|---|
| A soma ou a média | Acumulador |
| Quantos cumprem uma regra | Contador com if |
| Se um valor está lá | `in` |
| Onde um valor está | Posição começando em -1 |
| O maior ou o menor | Começar no primeiro item |
| Só alguns itens | Lista nova com `append()` |

# O que vimos

- Soma e média: acumulador e `len()`
- Contagem: contador com `if`
- `valor in lista` diz se o valor está na lista
- Posição: começa em `-1` e muda quando acha
- Maior e menor: começam no primeiro item, nunca em 0
- Uma lista nova se monta com `append()` dentro do `for`
- Confira o tamanho se a lista pode estar vazia
