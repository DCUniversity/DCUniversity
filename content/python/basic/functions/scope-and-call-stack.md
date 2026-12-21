# Uma variável criada dentro da função

Uma variável criada dentro de uma função é **local**: ela existe só enquanto a função roda. Fora dela, o Python não a conhece.

```python
def f():
    x = 10
    print(x)

f()
print(x)
```

:::output
10
Traceback (most recent call last):
  File "programa.py", line 6, in <module>
    print(x)
          ^
NameError: name 'x' is not defined
:::

# Cada chamada começa do zero

As variáveis locais são criadas quando a função começa e **descartadas** quando termina. Uma chamada não herda nada da anterior.

```python
def contar():
    n = 0
    n = n + 1
    print(n)

contar()
contar()
```

:::output
1
1
:::

# O escopo

O lugar onde um nome existe se chama **escopo**. Cada função tem o seu. Os nomes criados fora de qualquer função, no corpo principal do programa, são **globais**.

| Onde o nome nasce | Nome | Quem enxerga |
|---|---|---|
| Dentro de uma função | Local | Só aquela função |
| Fora de qualquer função | Global | O programa todo |

# Mesmo nome, variáveis diferentes

Uma local e uma global com o mesmo nome **não se misturam**. Dentro da função, vale a local; fora, a global.

```python
x = 1

def f():
    x = 2
    print("dentro", x)

f()
print("fora", x)
```

:::output
dentro 2
fora 1
:::

# Passo a passo

A atribuição `x = 2` dentro da função cria uma **nova** variável local. A global `x` continua valendo 1.

```python
x = 1

def f():
    x = 2
    print("dentro", x)

f()
print("fora", x)
```

```stack
main:
  x=1

main:
  x=1
f:
  x=2

main:
  x=1
```

# Por isso nomes iguais não atrapalham

Duas funções podem usar o mesmo nome de variável, como `total`, sem interferir uma na outra. Cada uma tem a sua.

```python
def soma(a, b):
    total = a + b
    return total

def produto(a, b):
    total = a * b
    return total

print(soma(2, 3))
print(produto(2, 3))
```

:::output
5
6
:::

# Ler uma global

Uma função pode **ler** uma variável global, se não criar uma local com o mesmo nome.

```python
nome = "Ana"

def f():
    print(nome)

f()
nome = "Bia"
f()
```

:::output
Ana
Bia
:::

# Mudar uma global dá erro

Mas atribuir ao nome dentro da função o torna local. Se a função lê o nome antes de dar valor a ele, o Python reclama.

```python
total = 0

def somar(n):
    total = total + n

somar(5)
```

# O erro dessa tentativa

Ao executar o programa do slide anterior, o Python mostra este erro. A última linha diz o problema: a variável local `total` foi lida antes de receber um valor.

:::output
Traceback (most recent call last):
  File "programa.py", line 6, in <module>
    somar(5)
    ~~~~~^^^
  File "programa.py", line 4, in somar
    total = total + n
            ^^^^^
UnboundLocalError: cannot access local variable 'total' where it is not associated with a value
:::

# A forma certa: receber e devolver

Em vez de mexer em uma global, a função recebe o valor por parâmetro e **devolve** o resultado. Quem chamou guarda.

```python
def somar(total, n):
    return total + n

total = 0
total = somar(total, 5)
print(total)
```

:::output
5
:::

# Funções chamando funções

Uma função pode chamar outra, e esta pode chamar uma terceira. Quando a última termina, o controle volta, uma por uma, até a primeira.

```python
def c(n):
    return n + 1

def b(n):
    r = c(n)
    return r * 2

def a(n):
    s = b(n)
    return s + 10

print(a(3))
```

:::output
18
:::

# A pilha de chamadas

O Python empilha um **quadro** para cada chamada em andamento. O mais novo fica em cima. Cada quadro tem as suas variáveis locais, separadas das outras.

```stack
main:

main:
a:
  n=3

main:
a:
  n=3
b:
  n=3

main:
a:
  n=3
b:
  n=3
c:
  n=3
```

# Voltando pela pilha

Quando `c` devolve 4, o quadro dela some, e `b` guarda o 4 em `r`. Quando `b` devolve 8, o quadro dela some, e `a` guarda o 8 em `s`. No fim, `a` devolve 18 e some.

```stack
main:
a:
  n=3
b:
  n=3
  r=4

main:
a:
  n=3
  s=8

main:
```

# Cada quadro tem o seu n

Os três quadros têm uma variável chamada `n`, todos valendo 3. São três variáveis diferentes: mudar uma não muda as outras.

:::callout{type="note"}
A pilha explica o `NameError` do começo: depois que a função termina, o quadro dela some, e as variáveis locais somem junto.
:::

# Lendo o traceback como uma pilha

Quando um erro acontece, o Python mostra a pilha, das chamadas mais antigas para as mais novas. A última linha é a causa.

```python
def b(n):
    return n / 0

def a(n):
    return b(n)

print(a(3))
```

:::output
Traceback (most recent call last):
  File "programa.py", line 7, in <module>
    print(a(3))
          ~^^^
  File "programa.py", line 5, in a
    return b(n)
  File "programa.py", line 2, in b
    return n / 0
           ~~^~~
ZeroDivisionError: division by zero
:::

# O que vimos

- Uma variável criada dentro da função é local e some quando a função termina
- Fora da função, o nome local não existe: `NameError`
- Uma local e uma global com o mesmo nome são variáveis diferentes
- Para devolver um resultado, use parâmetros e `return`, e não variáveis globais
- Uma função pode chamar outra, e cada chamada tem o seu quadro
- A pilha de chamadas mostra os quadros, o mais novo em cima
- O traceback é a pilha no momento do erro
