# Quando a posição não diz nada

Vamos guardar as notas de três pessoas em uma lista. O que o `notas[1]` quer dizer? Só sabemos se lembrarmos a ordem.

```python
notas = [8, 9, 7]
print(notas[1])
```

:::output
9
:::

# Dar um nome a cada valor

Seria mais fácil pedir a nota **da Bia**, em vez da nota "da posição 1". Para isso existe o **dicionário**: cada valor tem um nome, chamado **chave**.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7}
print(notas)
```

:::output
{'Ana': 8, 'Bia': 9, 'Caio': 7}
:::

# O dicionário como uma tabela

Um dicionário é escrito entre chaves `{ }`. Cada item é um par **chave: valor**, e os pares são separados por vírgula. Veja como uma tabela: uma linha por chave.

```dict
notas={'Ana': 8, 'Bia': 9, 'Caio': 7}
```

# Chave e valor

A **chave** é o nome que usamos para procurar. O **valor** é o que está guardado com ela.

1. A chave vem antes dos dois pontos, e costuma ser um texto (ou um número)
2. O valor vem depois, e pode ser qualquer coisa
3. Cada chave aparece **uma vez** só

:::callout{type="note"}
Na lista, o índice (0, 1, 2) é dado pelo Python. No dicionário, as chaves são escolhidas por nós.
:::

# Pegando um valor pela chave

Para pegar um valor, escreva o dicionário e a chave entre colchetes, como no índice da lista. A diferença é que, aqui, a chave é o nome.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7}
print(notas["Bia"])
print(notas["Caio"])
```

:::output
9
7
:::

# Passo a passo com marcação

O Python procura a chave na tabela e devolve o valor que está na mesma linha. Veja a linha escolhida por cada chave.

```dict
notas={'Ana': 8, 'Bia': 9, 'Caio': 7}
mark=['Bia']

notas={'Ana': 8, 'Bia': 9, 'Caio': 7}
mark=['Caio']
```

# Uma chave que não existe: KeyError

Pedir uma chave que não está no dicionário dá erro. O erro se chama `KeyError`, "erro de chave", e a mensagem mostra a chave que faltou.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7}
print(notas["Eva"])
```

:::output
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    print(notas["Eva"])
          ~~~~~^^^^^^^
KeyError: 'Eva'
:::

# Perguntando antes: in

O `in` pergunta se uma **chave** existe e devolve `True` ou `False`. Com um `if`, evitamos o `KeyError`.

```python
notas = {"Ana": 8, "Bia": 9}
if "Eva" in notas:
    print(notas["Eva"])
else:
    print("Eva não está no dicionário")
```

:::output
Eva não está no dicionário
:::

# O in olha só as chaves

O `in` não procura entre os valores. Veja os três casos.

```python
notas = {"Ana": 10, "Caio": 7, "Dan": 6}
print("Dan" in notas)
print("Eva" in notas)
print(6 in notas)
```

:::output
True
False
False
:::

:::callout{type="mistake"}
O `6` é um valor, não uma chave. Por isso `6 in notas` dá `False`.
:::

# Acrescentando um par

Atribuir a uma chave **nova** cria o par. O dicionário cresce uma linha.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7}
notas["Dan"] = 6
print(notas)
```

```dict
notas={'Ana': 8, 'Bia': 9, 'Caio': 7}

notas={'Ana': 8, 'Bia': 9, 'Caio': 7, 'Dan': 6}
mark=['Dan']
```

# Mudando um valor

A mesma forma, com uma chave que **já existe**, troca o valor. Não nasce uma chave repetida.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7, "Dan": 6}
notas["Ana"] = 10
print(notas)
```

```dict
notas={'Ana': 8, 'Bia': 9, 'Caio': 7, 'Dan': 6}

notas={'Ana': 10, 'Bia': 9, 'Caio': 7, 'Dan': 6}
mark=['Ana']
```

# Criar ou mudar: uma só forma

A atribuição `notas[chave] = valor` serve para os dois casos. O Python decide sozinho.

1. A chave **não existe**: o par é criado
2. A chave **existe**: o valor é trocado

# Passo a passo com variáveis

Veja o dicionário mudar a cada linha. Primeiro nasce o par `Dan`, depois o valor da `Ana` é trocado.

```python
notas = {"Ana": 8, "Bia": 9}
notas["Dan"] = 6
notas["Ana"] = 10
print(notas)
```

```steps mode=highlight
1:
notas={'Ana': 8, 'Bia': 9}

2:
notas={'Ana': 8, 'Bia': 9, 'Dan': 6}

3:
notas={'Ana': 10, 'Bia': 9, 'Dan': 6}

4:
notas={'Ana': 10, 'Bia': 9, 'Dan': 6}
```

# Quantos pares: len

A função `len()` também funciona com dicionários: devolve o número de pares.

```python
notas = {"Ana": 8, "Bia": 9, "Caio": 7}
print(len(notas))
notas["Dan"] = 6
print(len(notas))
```

:::output
3
4
:::

# Apagando um par: del

O `del` apaga o par de uma chave. A chave precisa existir, senão dá `KeyError`.

```python
notas = {"Ana": 10, "Bia": 9, "Caio": 7, "Dan": 6}
del notas["Bia"]
print(notas)
```

```dict
notas={'Ana': 10, 'Bia': 9, 'Caio': 7, 'Dan': 6}
mark=['Bia']

notas={'Ana': 10, 'Caio': 7, 'Dan': 6}
```

# Um dicionário começa vazio

Um dicionário pode começar vazio, com `{}`, e ir recebendo pares. É o mesmo que a lista `[]` com o `append()`.

```python
agenda = {}
print(agenda, len(agenda))
agenda["Ana"] = "9999-1111"
print(agenda, len(agenda))
```

:::output
{} 0
{'Ana': '9999-1111'} 1
:::

# Valores de vários tipos

Os valores podem ser de qualquer tipo, e um dicionário pode descrever uma coisa só, como uma ficha. Cada chave diz o que o valor significa.

```python
pessoa = {"nome": "Ana", "idade": 20}
print(pessoa["nome"])
print(pessoa["idade"] + 1)
```

:::output
Ana
21
:::

# O que vimos

- Um dicionário guarda pares `chave: valor`, entre chaves: `{"Ana": 8}`
- `d[chave]` pega o valor; uma chave que não existe dá `KeyError`
- `chave in d` pergunta se a chave existe
- `d[chave] = valor` cria o par ou troca o valor
- `del d[chave]` apaga o par
- `len(d)` é o número de pares
- `{}` é um dicionário vazio
