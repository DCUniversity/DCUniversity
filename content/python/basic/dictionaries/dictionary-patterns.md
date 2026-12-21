# Contar quantas vezes cada coisa aparece

Uma turma votou em quem será o representante. Queremos saber **quantos votos** cada pessoa teve. Não sabemos de antemão quais nomes vão aparecer, então não dá para criar uma variável para cada um.

```python
votos = ["Ana", "Bia", "Ana", "Caio", "Ana", "Bia"]
```

# Uma tabela de contagem

A ideia é um dicionário em que a **chave é o nome** e o **valor é a contagem**. Ele começa vazio e vai crescendo conforme os nomes aparecem.

```dict
contagem={}

contagem={'Ana': 1}
mark=['Ana']

contagem={'Ana': 1, 'Bia': 1}
mark=['Bia']

contagem={'Ana': 2, 'Bia': 1}
mark=['Ana']
```

# Contando com if e else

Para cada voto, há dois casos: o nome já está na tabela, e somamos 1; ou ainda não está, e ele entra com 1.

```python
votos = ["Ana", "Bia", "Ana", "Caio", "Ana", "Bia"]
contagem = {}
for voto in votos:
    if voto in contagem:
        contagem[voto] = contagem[voto] + 1
    else:
        contagem[voto] = 1
print(contagem)
```

:::output
{'Ana': 3, 'Bia': 2, 'Caio': 1}
:::

# Passo a passo da contagem

Veja a tabela mudar a cada voto. O primeiro voto de cada nome cria o par; os seguintes só somam.

```python
votos = ["Ana", "Bia", "Ana"]
contagem = {}
for voto in votos:
    if voto in contagem:
        contagem[voto] = contagem[voto] + 1
    else:
        contagem[voto] = 1
```

```steps mode=highlight
1:
votos=['Ana', 'Bia', 'Ana']

2:
votos=['Ana', 'Bia', 'Ana']
contagem={}

3:
votos=['Ana', 'Bia', 'Ana']
contagem={}
voto='Ana'

4:
votos=['Ana', 'Bia', 'Ana']
contagem={}
voto='Ana'

7:
votos=['Ana', 'Bia', 'Ana']
contagem={'Ana': 1}
voto='Ana'

3:
votos=['Ana', 'Bia', 'Ana']
contagem={'Ana': 1}
voto='Bia'

4:
votos=['Ana', 'Bia', 'Ana']
contagem={'Ana': 1}
voto='Bia'

7:
votos=['Ana', 'Bia', 'Ana']
contagem={'Ana': 1, 'Bia': 1}
voto='Bia'

3:
votos=['Ana', 'Bia', 'Ana']
contagem={'Ana': 1, 'Bia': 1}
voto='Ana'

4:
votos=['Ana', 'Bia', 'Ana']
contagem={'Ana': 1, 'Bia': 1}
voto='Ana'

5:
votos=['Ana', 'Bia', 'Ana']
contagem={'Ana': 2, 'Bia': 1}
voto='Ana'
```

# A versão curta, com get()

O `get(voto, 0)` já resolve os dois casos: devolve a contagem atual, ou 0 se o nome ainda não existe. Depois é só somar 1.

```python
votos = ["Ana", "Bia", "Ana", "Caio", "Ana", "Bia"]
contagem = {}
for voto in votos:
    contagem[voto] = contagem.get(voto, 0) + 1
print(contagem)
```

:::output
{'Ana': 3, 'Bia': 2, 'Caio': 1}
:::

# Mostrando o resultado

Para mostrar uma linha por pessoa, percorremos a tabela com `items()`.

```python
for nome, qtd in contagem.items():
    print(nome, qtd)
```

:::output
Ana 3
Bia 2
Caio 1
:::

# Contando letras de um texto

O mesmo padrão serve para qualquer coisa que se repete. Em um texto, o `for` entrega um caractere por volta.

```python
texto = "banana"
letras = {}
for letra in texto:
    letras[letra] = letras.get(letra, 0) + 1
print(letras)
```

:::output
{'b': 1, 'a': 3, 'n': 2}
:::

# Somando por chave

Em vez de contar de 1 em 1, podemos somar valores. Aqui, os gastos de uma semana são somados por categoria. As duas listas andam juntas: a posição `i` de uma combina com a posição `i` da outra.

```python
categorias = ["mercado", "lazer", "mercado", "transporte", "lazer"]
valores = [120.5, 80.0, 60.0, 35.0, 45.5]
totais = {}
for i in range(len(categorias)):
    categoria = categorias[i]
    totais[categoria] = totais.get(categoria, 0) + valores[i]
print(totais)
```

:::output
{'mercado': 180.5, 'lazer': 125.5, 'transporte': 35.0}
:::

# Achar o maior da tabela

Depois de contar, o padrão do maior mostra **quem** tem mais votos. É o mesmo do deck anterior.

```python
vencedor = ""
mais = 0
for nome, qtd in contagem.items():
    if qtd > mais:
        mais = qtd
        vencedor = nome
print(vencedor, mais)
```

:::output
Ana 3
:::

:::callout{type="note"}
Se duas pessoas tiverem o maior número, o `>` fica com a primeira que apareceu na tabela.
:::

# Uma tabela de consulta

Um dicionário também serve para **traduzir**: o número do dia vira o nome do dia. A tabela substitui uma sequência longa de `if` e `elif`.

```python
dias = {1: "domingo", 2: "segunda", 3: "terça", 4: "quarta",
        5: "quinta", 6: "sexta", 7: "sábado"}
numero = 3
print(dias[numero])
```

:::output
terça
:::

# A consulta com um valor padrão

Se o número não estiver na tabela, `dias[numero]` dá `KeyError`. Com `get()`, escolhemos o que mostrar nesse caso.

```python
print(dias.get(9, "dia inválido"))
```

:::output
dia inválido
:::

# Qual escolher: if, elif ou tabela

A mesma tradução com `if` e `elif` precisaria de sete ramos. Com a tabela, os dados ficam em um lugar só e o código tem uma linha.

1. Poucos casos, com contas diferentes em cada um: `if` e `elif`
2. Muitos casos que só **trocam um valor por outro**: tabela
3. Para mudar ou acrescentar um caso, na tabela basta uma linha

# O que vimos

- Contar: `contagem[x] = contagem.get(x, 0) + 1`
- Somar por chave: `totais[k] = totais.get(k, 0) + valor`
- Para mostrar a tabela: `for chave, valor in d.items()`
- O maior valor da tabela é achado com o padrão do maior, guardando a chave
- Uma tabela de consulta troca um valor por outro, sem `if`
