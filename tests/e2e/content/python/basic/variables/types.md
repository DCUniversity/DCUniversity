# O que é um tipo?

Todo valor em Python tem um tipo.

O tipo diz que operações fazem sentido com aquele valor.

# Por que os tipos importam?

Python precisa saber com que tipo de valor está trabalhando.

Somar dois números dá outro número. Somar dois textos junta os textos em um só.

Misturar tipos sem cuidado causa erros, e esses erros costumam ser a primeira dificuldade de quem está começando.

Por isso, antes de escrever qualquer conta, vale a pena se perguntar: que tipo de valor eu tenho aqui?

Quando a resposta é clara, o resto do programa fica muito mais fácil de entender e de consertar.

# Os tipos básicos

# Tipos em uma lista

Os tipos que vamos ver primeiro são:

- **Texto**, como `"olá"`
- **Números**
  - inteiros, como `3`
  - com vírgula, como `2.5`
- Verdadeiro ou falso

Cada tipo tem *regras próprias*, e ***nenhuma delas muda sozinha***.

# Tipos em ordem

Para descobrir o tipo de um valor, siga os passos:

1. Olhe o valor
   1. se tem aspas, é um texto
   2. se é só número, veja se tem vírgula
2. Pergunte: *que operações fazem sentido?*
3. Confira com `type()`

# Texto

Um texto é uma sequência de caracteres entre aspas.

Podemos juntar dois textos com o sinal de mais.

# Números

Números inteiros e números com vírgula são tipos diferentes.

Contas com números funcionam como na matemática.

# Os tipos em cartões

Cada cartão mostra valores de um mesmo tipo.

::::cards
:::card{name="Números inteiros" code="int(n)"}
1
2
3
4
:::
:::card{name="Texto" code="str(s)"}
"olá"
"abc"
:::
:::card{name="Verdadeiro ou falso" code="bool(b)"}
True
False
:::
::::

# Avisos

Quatro tipos de aviso:

:::callout{type="tip"}
Use `type()` para descobrir o tipo de um valor.
:::

:::callout{type="warning"}
Misturar tipos sem cuidado causa erros.
:::

:::callout{type="mistake"}
Escrever `"3"` com aspas cria um **texto**, não um número.
:::

:::callout{type="note"}
Os nomes dos tipos em Python começam com letra minúscula.
:::

# Operadores

Cada operador faz uma coisa:

| Símbolo | O que faz | Exemplo |
|---------|-----------|---------|
| `+`     | soma      | `2 + 3` |
| `-`     | subtrai   | `5 - 1` |
| `*`     | multiplica | `4 * 2` |

# Qual é o tipo?

:::text
Qual é o tipo de `3.14`?
:::

# Um pouco de código

Este laço soma os números de uma lista:

```python
total = 0
for n in [1, 2, 3]:
    total = total + n
print(total)
```

```steps mode=highlight
1:
total=0

2:
total=0
n=1

3:
total=1
n=1
```

# Código grande

```large
legume_top = 'Abóbora'
```

# Uma variável é uma caixa

Imagem de uma caixa com um nome e um valor.

![Uma caixa chamada nome que guarda o texto Ana](caixa.svg)

# Uma lista de nomes

```list
nomes=['ana', 'bia']

nomes=['ana', 'bia', 'caio']
mark=[1]

nomes=['ana', 'bia', 'caio']
mark=[0:2]

nomes=['ana', 'bia', 'caio']
mark=[0]; [2]

m=[[1, 2], [3, 4]]
mark=[0][1]

itens=[{'a': 1}, {1, 2}, (5, 6), 3.5]
mark=[2][0]
```

# Um dicionário de notas

```dict
notas={'ana': 8, 'bia': 9}

notas={'ana': 8, 'bia': 9, 'caio': 7}
mark=['caio']

notas={'ana': 8, 'bia': 9, 'caio': 7}
mark=['ana']; ['bia']

turma={'ana': [8, 9, 7], 'bia': [6, 10]}
mark=['ana'][1]

turma={'ana': [8, 9, 7], 'bia': [6, 10]}
mark=['bia'][0:2]

dados={(1, 2): {'x': 1}, 3: {1, 2}}
mark=[3]
```

# A pilha de chamadas

```stack
main:
  n=3

main:
  n=3
fatorial:
  n=3

main:
  n=3
fatorial:
  n=3
fatorial:
  n=2

main:
  n=3
fatorial:
  n=3
fatorial:
  n=2
fatorial:
  n=1

main:
  n=3
fatorial:
  n=3
fatorial:
  n=2
fatorial:
  n=1
fatorial:
  n=0

main:
  n=3
fatorial:
  n=3
fatorial:
  n=2
fatorial:
  n=1
fatorial:
  n=0
fatorial:
  n=-1

main:
  n=3
fatorial:
  n=3
fatorial:
  n=2

main:
  n=3
  resultado=6
```

# O que o programa mostra

O `print` escreve na tela:

```python
print("Olá, mundo!")
print()
print("Tchau")
```

:::output
Olá, mundo!

Tchau
:::
