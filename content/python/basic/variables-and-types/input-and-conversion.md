# Lendo o que a pessoa digita

Até agora todos os valores estavam escritos no código. Com `input` o programa pode perguntar e esperar uma resposta.

```python
nome = input("Qual é o seu nome? ")
print("Olá,", nome)
```

:::output
Qual é o seu nome? Ana
Olá, Ana
:::

# Quem digitou o quê

Na saída acima, o programa mostrou a pergunta e esperou. O que aparece depois da pergunta, o `Ana`, foi digitado por quem estava usando o programa.

:::callout{type="note"}
Nos exemplos deste deck, o que a pessoa digita aparece logo depois da pergunta. É a única coisa que não vem do código.
:::

# A pergunta vai dentro do input

O texto entre parênteses é mostrado antes de o programa esperar a resposta. Ele é só uma mensagem para quem vai digitar.

```python
cidade = input("Em que cidade você mora? ")
print("Você mora em", cidade)
```

:::output
Em que cidade você mora? Recife
Você mora em Recife
:::

# A resposta fica guardada

O `input` devolve o que foi digitado, e o `=` guarda esse valor na variável, como em qualquer atribuição.

```python
nome = input("Qual é o seu nome? ")
```

```steps mode=highlight
1:
nome='Ana'
```

# O input sempre devolve texto

Mesmo quando a pessoa digita um número, o valor que chega ao programa é um texto, um `str`.

```python
idade = input("Quantos anos você tem? ")
print(idade)
print(type(idade))
```

:::output
Quantos anos você tem? 20
20
<class 'str'>
:::

# Um problema

O que acontece se tentarmos somar 1 a essa idade?

```python
idade = input("Quantos anos você tem? ")
print(idade + 1)
```

:::output
Quantos anos você tem? 20
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    print(idade + 1)
          ~~~~~~^~~
TypeError: can only concatenate str (not "int") to str
:::

# É o TypeError que já conhecemos

`idade` é um texto, e `1` é um número. O `+` não junta os dois. Precisamos transformar o texto em número.

:::callout{type="tip"}
Quando um valor chega com o tipo errado, converta-o para o tipo de que você precisa.
:::

# Convertendo para inteiro com int()

A função `int()` recebe um texto com um número inteiro e devolve um `int`.

```python
idade = int(input("Quantos anos você tem? "))
print(idade + 1)
```

:::output
Quantos anos você tem? 20
21
:::

# A conversão passo a passo

Primeiro o `input` devolve um texto. Depois o `int()` o transforma em número.

```python
texto = input("Quantos anos você tem? ")
idade = int(texto)
```

```steps mode=highlight
1:
texto='20'

2:
texto='20'
idade=20
```

# Convertendo para decimal com float()

Para números com ponto decimal, usamos `float()`.

```python
altura = float(input("Qual é a sua altura? "))
print(altura * 100)
```

:::output
Qual é a sua altura? 1.75
175.0
:::

# Ponto, e não vírgula

Quem digita `1,75` com vírgula faz o `float()` falhar. Em Python, o separador decimal é o ponto.

```python
altura = float(input("Qual é a sua altura? "))
```

:::output
Qual é a sua altura? 1,75
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    altura = float(input("Qual é a sua altura? "))
             ~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
ValueError: could not convert string to float: '1,75'
:::

# ValueError: valor que não dá para converter

O tipo do valor, texto, está certo. O que não está certo é o **conteúdo**: `1,75` não parece um número com ponto decimal.

```python
idade = int(input("Idade? "))
```

:::output
Idade? vinte
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    idade = int(input("Idade? "))
ValueError: invalid literal for int() with base 10: 'vinte'
:::

# Lendo o ValueError

A última linha diz o que o Python tentou fazer e com qual valor: ele tentou converter `'vinte'` em um inteiro, e não conseguiu.

:::callout{type="note"}
`ValueError` quer dizer "erro de valor". O tipo serve para a conversão, mas aquele valor não.
:::

# int() não aceita decimal em texto

O texto `"3.5"` tem ponto decimal, e o `int()` espera um número inteiro.

```python
numero = int("3.5")
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    numero = int("3.5")
ValueError: invalid literal for int() with base 10: '3.5'
:::

# int() e float() com números

Elas também convertem números. O `int()` corta a parte decimal, sem arredondar.

```python
print(int(3.9))
print(float(7))
```

:::output
3
7.0
:::

# De número para texto com str()

A função `str()` transforma um valor em texto. Isso resolve a mistura de texto e número do deck anterior.

```python
idade = 20
print("Idade: " + str(idade))
```

:::output
Idade: 20
:::

# Juntando tudo

Um programa que lê dois números, converte e soma.

```python
a = int(input("Primeiro número? "))
b = int(input("Segundo número? "))
print("Soma:", a + b)
```

:::output
Primeiro número? 3
Segundo número? 4
Soma: 7
:::

# Cada passo da soma

O `a` e o `b` começam como texto e viram números. Só depois a soma é calculada.

```python
a = int(input("Primeiro número? "))
b = int(input("Segundo número? "))
soma = a + b
```

```steps mode=highlight
1:
a=3

2:
a=3
b=4

3:
a=3
b=4
soma=7
```

# O que vimos

- `input("pergunta")` mostra a pergunta e devolve o que foi digitado
- O `input` sempre devolve texto, mesmo que a pessoa digite um número
- `int()` e `float()` convertem um texto em número; `str()` converte em texto
- `float()` só entende o ponto decimal, nunca a vírgula
- `ValueError`: o valor não pode ser convertido, como `int("vinte")`
- `int()` corta a parte decimal, sem arredondar
