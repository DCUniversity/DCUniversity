# Todo valor tem um tipo

Os valores que já usamos não são todos iguais. Um número, um número com vírgula e um texto são de tipos diferentes.

::::cards
:::card{name="Número inteiro" code="int"}
20
:::
:::card{name="Número com vírgula" code="float"}
1.75
:::
:::card{name="Texto" code="str"}
"Ana"
:::
::::

# int: número inteiro

Um `int` é um número sem parte decimal. Pode ser positivo, negativo ou zero.

```python
idade = 20
saldo = -150
zero = 0
```

```variables
idade=20

idade=20
saldo=-150

idade=20
saldo=-150
zero=0
```

# float: número com vírgula

Um `float` é um número com parte decimal. Em Python, a vírgula decimal é escrita como **ponto**.

```python
altura = 1.75
preco = 4.5
```

:::callout{type="mistake"}
Escrever `1,75` com vírgula não cria um `float`. Para o Python, a vírgula separa valores.
:::

# str: texto

Um `str` é um texto, escrito entre aspas. Ele pode ter letras, números, espaços e símbolos.

```python
nome = "Ana"
telefone = "11 90000-0000"
```

```variables
nome='Ana'

nome='Ana'
telefone='11 90000-0000'
```

# Descobrindo o tipo com type()

A função `type()` diz o tipo de um valor. O `print` mostra a resposta.

```python
print(type(20))
```

:::output
<class 'int'>
:::

# Lendo a resposta

`<class 'int'>` quer dizer "da classe `int`". Por enquanto, leia só o nome do tipo entre aspas.

```python
print(type(1.75))
print(type("Ana"))
```

:::output
<class 'float'>
<class 'str'>
:::

# O tipo de uma variável

Uma variável tem o tipo do valor que ela guarda.

```python
idade = 20
print(type(idade))
```

:::output
<class 'int'>
:::

# Mostrando o valor e o tipo

Dá para mostrar os dois no mesmo `print`, separados por vírgula.

```python
idade = 20
altura = 1.75
nome = "Ana"
print(idade, type(idade))
print(altura, type(altura))
print(nome, type(nome))
```

:::output
20 <class 'int'>
1.75 <class 'float'>
Ana <class 'str'>
:::

# As aspas mudam o tipo

Escrito sem aspas, `5` é um número. Com aspas, `"5"` é um texto, mesmo parecendo um número.

```python
print(type(5))
print(type("5"))
```

:::output
<class 'int'>
<class 'str'>
:::

# Na tela, parecem iguais

O `print` mostra os dois do mesmo jeito. O tipo só aparece quando perguntamos.

```python
print(5)
print("5")
```

:::output
5
5
:::

# Somando números

Com números, o `+` soma.

```python
print(5 + 3)
```

:::output
8
:::

# Somando textos

Com textos, o `+` junta um texto no outro. Isso se chama **concatenar**.

```python
print("5" + "3")
```

:::output
53
:::

# O mesmo sinal, dois comportamentos

O `+` faz coisas diferentes, de acordo com o tipo dos valores.

```python
print(5 + 3)
print("5" + "3")
```

:::output
8
53
:::

# Misturando tipos

E se juntarmos um texto com um número?

```python
print("Idade: " + 20)
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    print("Idade: " + 20)
          ~~~~~~~~~~^~~~
TypeError: can only concatenate str (not "int") to str
:::

# Lendo o TypeError

O tipo do erro é `TypeError`: um erro de tipo. A explicação diz que só dá para juntar um texto com outro texto, e aqui tem um `int`.

:::callout{type="note"}
O Python não adivinha o que você quer. Somar texto com número não faz sentido, então ele para e avisa.
:::

# Consertando com a vírgula

Se só queremos mostrar o texto e o número, a vírgula do `print` resolve.

```python
print("Idade:", 20)
```

:::output
Idade: 20
:::

# O que vimos

- Todo valor tem um tipo: `int`, `float` ou `str`
- `int` é número inteiro, `float` é número com ponto decimal e `str` é texto
- `type()` mostra o tipo de um valor ou de uma variável
- As aspas mudam o tipo: `5` é número e `"5"` é texto
- O `+` soma números e concatena textos
- Misturar texto e número no `+` dá `TypeError`
