# Uma função que só mostra

Até agora, as funções **mostram** o resultado com `print`. Mas, às vezes, o programa precisa **usar** o resultado: somá-lo, guardá-lo, compará-lo.

```python
def dobro(n):
    print(n * 2)

dobro(4)
```

:::output
8
:::

# return devolve um valor

O `return` entrega um valor de volta para quem chamou a função. A chamada passa a **valer** esse valor, como se fosse uma variável ou uma conta.

```python
def dobro(n):
    return n * 2

resultado = dobro(4)
print(resultado)
```

:::output
8
:::

# Passo a passo

Na chamada `dobro(4)`, o `n` vale 4. O `return` calcula `4 * 2` e entrega o 8. O 8 é guardado em `resultado`.

```python
def dobro(n):
    return n * 2

resultado = dobro(4)
print(resultado)
```

```steps mode=highlight
1:

4:

2:
n=4

4:
resultado=8

5:
resultado=8
```

# Usando o valor devolvido

Como a chamada vale um número, ela pode aparecer onde um número aparece: em uma conta, em uma comparação, dentro de outra chamada.

```python
def dobro(n):
    return n * 2

print(dobro(2) + dobro(3))
print(dobro(5) > 8)
print(dobro(dobro(1)))
```

:::output
10
True
4
:::

# print mostra, return devolve

São duas coisas diferentes, e a confusão é comum.

| | `print` | `return` |
|---|---|---|
| O que faz | Escreve na tela | Entrega um valor ao código que chamou |
| O valor pode ser usado depois? | Não | Sim |
| Encerra a função? | Não | Sim |

# O que acontece sem return

Uma função sem `return` devolve um valor especial chamado `None` ("nada"). Guardar esse resultado e usá-lo dá erro.

```python
def dobro(n):
    print(n * 2)

r = dobro(4)
print(r)
print(r + 1)
```

:::output
8
None
Traceback (most recent call last):
  File "programa.py", line 6, in <module>
    print(r + 1)
          ~~^~~
TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'
:::

# Esse é o erro mais comum

O `print` dentro da função mostrou o 8, e parecia certo. Mas `r` guarda `None`. Se uma função deve **calcular** algo, ela deve usar `return`.

:::callout{type="mistake"}
`TypeError` com `NoneType` quase sempre quer dizer: a função mostrou o valor com `print`, em vez de devolvê-lo com `return`.
:::

# return encerra a função

Na hora do `return`, a função termina. As linhas depois dele **não rodam**.

```python
def f():
    return 1
    print("nunca")

print(f())
```

:::output
1
:::

# Vários return

Uma função pode ter vários `return`, em caminhos diferentes. O primeiro que for executado encerra a função.

```python
def classificar(n):
    if n >= 0:
        return "positivo"
    return "negativo"

print(classificar(3))
print(classificar(-1))
```

:::output
positivo
negativo
:::

# Devolvendo True ou False

Uma função que responde a uma pergunta devolve um `bool`. Fica fácil usá-la dentro de um `if`.

```python
def par(n):
    return n % 2 == 0

if par(4):
    print("quatro é par")
print(par(3))
```

:::output
quatro é par
False
:::

# A função que decide

Em vez de `print` dentro da função, o programa chamador decide o que fazer com a resposta. A mesma função serve para vários usos.

```python
def maior(a, b):
    if a > b:
        return a
    else:
        return b

print(maior(3, 9))
print(maior(3, 9) * 2)
```

:::output
9
18
:::

# Uma função main

Um programa de verdade tem várias etapas: ler, calcular, mostrar. Costuma-se juntar todas em uma função chamada `main` ("principal") e chamá-la **uma vez**, no fim.

```python
def dobro(n):
    return n * 2

def main():
    numero = int(input("Número: "))
    print(f"O dobro é {dobro(numero)}")

main()
```

:::output
Número: 6
O dobro é 12
:::

# O padrão main

As funções de apoio ficam em cima; a `main` conta a história do programa; uma única linha, no fim, a chama.

```python
def dobro(n):
    return n * 2

def main():
    numero = int(input("Número: "))
    print(f"O dobro é {dobro(numero)}")

main()
```

1. As funções pequenas, que fazem uma coisa cada
2. A `main`, que usa `input`, chama as funções e mostra os resultados
3. A chamada `main()`, uma vez, na última linha

:::callout{type="note"}
As variáveis criadas dentro da `main` (como `numero`) são locais, existem só ali dentro. O próximo deck explica o que isso quer dizer.
:::

# Por que devolver e não mostrar

Uma função que **devolve** o valor pode ser usada para somar, comparar e guardar. Uma que só mostra serve para uma coisa. Por isso, funções de cálculo devolvem, e quem mostra é a `main`.

```python
def subtotal(quantidade, preco):
    return quantidade * preco

total = subtotal(2, 4.5) + subtotal(6, 0.75)
print(f"Total: R$ {total:.2f}")
```

:::output
Total: R$ 13.50
:::

# O que vimos

- `return valor` entrega um valor a quem chamou a função
- A chamada vale esse valor e pode entrar em contas e comparações
- `print` mostra; `return` devolve. Uma função de cálculo deve devolver
- Sem `return`, a função devolve `None`, e usá-lo em uma conta dá `TypeError`
- O `return` encerra a função na hora
- Uma função pode devolver um `bool` para responder a uma pergunta
- O padrão `main`: funções em cima, `main()` conta a história, uma chamada no fim
