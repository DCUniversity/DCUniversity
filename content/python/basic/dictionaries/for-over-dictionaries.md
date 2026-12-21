# Percorrendo um dicionário

Com uma lista, o `for` entrega um item de cada vez. Com um dicionário, o `for` entrega uma **chave** de cada vez.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7}
for nome in notas:
    print(nome)
```

:::output
Ana
Bia
Caio
:::

# Passo a passo: a variável do laço

A cada volta, `nome` guarda uma chave. O dicionário continua inteiro; só o `nome` muda.

```python
notas = {"Ana": 8, "Bia": 9}
for nome in notas:
    print(nome)
```

```steps mode=highlight
1:
notas={'Ana': 8, 'Bia': 9}

2:
notas={'Ana': 8, 'Bia': 9}
nome='Ana'

3:
notas={'Ana': 8, 'Bia': 9}
nome='Ana'

2:
notas={'Ana': 8, 'Bia': 9}
nome='Bia'

3:
notas={'Ana': 8, 'Bia': 9}
nome='Bia'
```

# Da chave ao valor

Com a chave na mão, pegamos o valor como já sabemos: `notas[nome]`.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7}
for nome in notas:
    print(nome, notas[nome])
```

:::output
Ana 8
Bia 9
Caio 7
:::

# O acumulador sobre os valores

O acumulador de antes funciona igual: soma o valor de cada chave. A média usa o `len()` do dicionário.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7, "Dan": 6}
soma = 0
for nome in notas:
    soma = soma + notas[nome]
print(soma, soma / len(notas))
```

:::output
30 7.5
:::

# Só os valores: values()

Quando não precisamos das chaves, `notas.values()` entrega só os valores, um de cada vez.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7}
for nota in notas.values():
    print(nota)
```

:::output
8
9
7
:::

# Chave e valor juntos: items()

O `notas.items()` entrega **um par** a cada volta. Por isso o `for` tem duas variáveis: a primeira recebe a chave, e a segunda, o valor.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7}
for nome, nota in notas.items():
    print(nome, "tirou", nota)
```

:::output
Ana tirou 8
Bia tirou 9
Caio tirou 7
:::

# Passo a passo com items()

Em cada volta, as duas variáveis recebem a chave e o valor de uma linha da tabela.

```python
notas = {"Ana": 8, "Bia": 9}
for nome, nota in notas.items():
    print(nome, nota)
```

```steps mode=highlight
1:
notas={'Ana': 8, 'Bia': 9}

2:
notas={'Ana': 8, 'Bia': 9}
nome='Ana'
nota=8

3:
notas={'Ana': 8, 'Bia': 9}
nome='Ana'
nota=8

2:
notas={'Ana': 8, 'Bia': 9}
nome='Bia'
nota=9

3:
notas={'Ana': 8, 'Bia': 9}
nome='Bia'
nota=9
```

# Um erro comum: faltou o items()

Sem o `items()`, o `for` entrega só a chave, mas a linha pede duas variáveis. O Python não consegue repartir.

```python
notas = {"Ana": 8, "Bia": 9}
for nome, nota in notas:
    print(nome)
```

:::output
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    for nome, nota in notas:
        ^^^^^^^^^^
ValueError: too many values to unpack (expected 2)
:::

# A ordem dos pares

O dicionário guarda os pares na ordem em que foram criados. O `for` segue essa ordem.

```python
notas = {"Ana": 8, "Bia": 9}
notas["Caio"] = 7
notas["Dan"] = 6
for nome in notas:
    print(nome)
```

:::output
Ana
Bia
Caio
Dan
:::

# Mudando os valores durante o for

Dentro do `for`, podemos **trocar o valor** de uma chave que já existe. Aqui, cada pessoa ganha um ponto.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7, "Dan": 6}
for nome in notas:
    notas[nome] = notas[nome] + 1
print(notas)
```

:::output
{'Ana': 9, 'Bia': 10, 'Caio': 8, 'Dan': 7}
:::

# Não acrescente chaves dentro do for

Trocar valores pode. Mas criar ou apagar chaves do dicionário que o `for` está percorrendo dá erro.

```python
notas = {"Ana": 8, "Bia": 9}
for nome in notas:
    notas["Novo"] = 0
```

:::output
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    for nome in notas:
                ^^^^^
RuntimeError: dictionary changed size during iteration
:::

# Lendo sem erro: get()

O `notas.get(chave, padrão)` devolve o valor da chave, e, se ela não existir, devolve o **padrão**. Não dá `KeyError`.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7, "Dan": 6}
print(notas.get("Ana", 0))
print(notas.get("Eva", 0))
```

:::output
8
0
:::

# get() no lugar do if

O `get()` faz em uma linha o que o `if chave in dicionário` faz em quatro. Se não passarmos o padrão, ele devolve `None`.

```python
notas = {"Ana": 8, "Bia": 9}
print(notas.get("Eva"))
```

:::output
None
:::

# O maior valor

O padrão do maior, das listas, agora guarda também **quem** tirou a maior nota. Os dois são atualizados juntos.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7, "Dan": 6}
maior_nome = ""
maior_nota = -1
for nome, nota in notas.items():
    if nota > maior_nota:
        maior_nota = nota
        maior_nome = nome
print(maior_nome, maior_nota)
```

:::output
Bia 9
:::

# Contando os que passam

O contador também funciona com `.values()`. Contamos as notas maiores ou iguais a 7.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7, "Dan": 6}
aprovados = 0
for nota in notas.values():
    if nota >= 7:
        aprovados = aprovados + 1
print(aprovados)
```

:::output
3
:::

# Uma lista com as chaves que passam

Para saber **quem** passou, guardamos as chaves em uma lista nova, com `append()`.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7, "Dan": 6}
destaques = []
for nome, nota in notas.items():
    if nota >= 8:
        destaques.append(nome)
print(destaques)
```

:::output
['Ana', 'Bia']
:::

# O que vimos

- `for chave in d` percorre as chaves, na ordem em que foram criadas
- `d.values()` entrega só os valores
- `for chave, valor in d.items()` entrega um par por volta
- Trocar valores dentro do `for` pode; criar ou apagar chaves, não
- `d.get(chave, padrão)` lê sem dar `KeyError`
- Os padrões de contar, somar e achar o maior funcionam igual
