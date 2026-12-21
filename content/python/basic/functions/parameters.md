# Uma função que não muda nunca

A função `saudar()` sempre diz o mesmo nome. Para saudar outra pessoa, seria preciso escrever outra função.

```python
def saudar_ana():
    print("Olá, Ana!")

def saudar_bia():
    print("Olá, Bia!")

saudar_ana()
saudar_bia()
```

:::output
Olá, Ana!
Olá, Bia!
:::

# Parâmetro: um valor que chega

Um **parâmetro** é uma variável escrita entre os parênteses do `def`. Cada chamada entrega um valor para ela. Assim, uma função só serve para todos os nomes.

```python
def saudar(nome):
    print(f"Olá, {nome}!")

saudar("Ana")
saudar("Bia")
```

:::output
Olá, Ana!
Olá, Bia!
:::

# Parâmetro e argumento

São duas palavras para as duas pontas da mesma ligação.

| Palavra | Onde fica | Exemplo |
|---|---|---|
| Parâmetro | No `def`, na definição | `def saudar(nome):` |
| Argumento | Na chamada | `saudar("Ana")` |

# Passo a passo

Na chamada, o argumento `"Ana"` é guardado na variável `nome`. Dentro da função, `nome` vale `"Ana"`.

```python
def saudar(nome):
    print(f"Olá, {nome}!")

saudar("Ana")
saudar("Bia")
```

```steps mode=highlight
1:

4:

2:
nome='Ana'

5:
nome='Ana'

2:
nome='Bia'
```

# Um parâmetro é uma variável da função

O parâmetro existe **só durante a chamada**. A cada chamada, ele recebe um valor novo. Fora da função, o nome não existe.

```python
def saudar(nome):
    print(f"Olá, {nome}!")

saudar("Ana")
print(nome)
```

:::output
Olá, Ana!
Traceback (most recent call last):
  File "programa.py", line 5, in <module>
    print(nome)
          ^^^^
NameError: name 'nome' is not defined
:::

# Vários parâmetros

Separe os parâmetros por vírgula. Cada chamada precisa dar um argumento para cada um.

```python
def apresentar(nome, idade):
    print(f"{nome} tem {idade} anos")

apresentar("Ana", 20)
apresentar("Caio", 7)
```

:::output
Ana tem 20 anos
Caio tem 7 anos
:::

# A ordem importa

Os argumentos são ligados aos parâmetros **pela posição**: o primeiro argumento vai para o primeiro parâmetro, o segundo para o segundo.

```python
def apresentar(nome, idade):
    print(f"{nome} tem {idade} anos")

apresentar("Ana", 20)
apresentar(20, "Ana")
```

:::output
Ana tem 20 anos
20 tem Ana anos
:::

# Trocar a ordem não dá erro

O Python não sabe o que cada argumento significa: ele só liga um por posição. O erro é nosso, e a saída fica sem sentido.

:::callout{type="mistake"}
`apresentar(20, "Ana")` roda sem aviso e mostra uma frase sem sentido. Confira a ordem dos argumentos antes de chamar.
:::

# Argumentos podem ser expressões

O argumento pode ser um valor, uma variável ou uma conta. O Python calcula o valor **antes** da chamada.

```python
def dobro(n):
    print(n * 2)

x = 5
dobro(4)
dobro(x)
dobro(x + 1)
```

:::output
8
10
12
:::

# O mesmo parâmetro, outro tipo

Os parâmetros não têm tipo fixo. O mesmo código funciona com o que o argumento permitir.

```python
def dobro(n):
    print(n * 2)

dobro(4)
dobro("ab")
```

:::output
8
abab
:::

# Poucos argumentos

Se a chamada dá menos argumentos do que há parâmetros, o Python avisa com um `TypeError`.

```python
def apresentar(nome, idade):
    print(nome, idade)

apresentar("Ana")
```

:::output
Traceback (most recent call last):
  File "programa.py", line 4, in <module>
    apresentar("Ana")
    ~~~~~~~~~~^^^^^^^
TypeError: apresentar() missing 1 required positional argument: 'idade'
:::

# Argumentos demais

Dar argumentos a mais também é um erro.

```python
def saudar(nome):
    print(nome)

saudar("Ana", "Bia")
```

:::output
Traceback (most recent call last):
  File "programa.py", line 4, in <module>
    saudar("Ana", "Bia")
    ~~~~~~^^^^^^^^^^^^^^
TypeError: saudar() takes 1 positional argument but 2 were given
:::

# Contas dentro da função

O corpo pode ter variáveis, contas e `if`, como qualquer programa. A variável criada dentro (como `subtotal`) também existe só na chamada.

```python
def item(produto, quantidade, preco):
    subtotal = quantidade * preco
    print(f"{quantidade} x {produto}: R$ {subtotal:.2f}")

item("Café", 2, 4.5)
item("Pão", 6, 0.75)
```

:::output
2 x Café: R$ 9.00
6 x Pão: R$ 4.50
:::

# Passo a passo com três parâmetros

Cada chamada cria os três parâmetros e a variável `subtotal`, e as descarta ao terminar.

```python
def item(produto, quantidade, preco):
    subtotal = quantidade * preco
    print(f"{quantidade} x {produto}: R$ {subtotal:.2f}")

item("Café", 2, 4.5)
```

```steps mode=highlight
1:

5:

2:
produto='Café'
quantidade=2
preco=4.5

3:
produto='Café'
quantidade=2
preco=4.5
subtotal=9.0
```

# Uma função que repete um símbolo

Com parâmetros, uma função faz uma linha de qualquer símbolo e tamanho. É a mesma ideia de `"=" * 24`, agora reutilizável.

```python
def separador(simbolo, tamanho):
    print(simbolo * tamanho)

separador("=", 10)
separador("-", 5)
```

:::output
==========
-----
:::

# Lista como argumento

O argumento pode ser uma lista inteira, e a função pode percorrê-la com `for`.

```python
def mostrar(nomes):
    for nome in nomes:
        print(f"- {nome}")

mostrar(["Ana", "Bia"])
```

:::output
- Ana
- Bia
:::

# O que vimos

- Parâmetro: variável no `def`. Argumento: valor na chamada
- Os argumentos entram nos parâmetros **pela posição**
- Um parâmetro só existe durante a chamada
- Dar menos ou mais argumentos que parâmetros é `TypeError`
- Um argumento pode ser um valor, uma variável, uma conta ou uma lista
- Dentro da função cabem contas e variáveis, como em qualquer programa
