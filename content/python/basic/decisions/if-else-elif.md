# Decidindo o que fazer

Até aqui, todo programa executava todas as linhas, de cima para baixo. Com `if`, uma parte do programa só roda **se** uma condição for verdadeira.

```python
idade = 20
if idade >= 18:
    print("Maior de idade")
```

:::output
Maior de idade
:::

# As partes de um if

O `if` tem três partes: a condição, os dois pontos no fim da linha e o bloco de código embaixo.

```python
if idade >= 18:
    print("Maior de idade")
```

1. A palavra `if`, e depois a condição
2. Os dois pontos `:` no fim da linha
3. O bloco: as linhas recuadas embaixo

# A condição é uma comparação

Lembra do `True` e do `False`? A condição de um `if` é uma comparação, e o bloco só roda quando ela dá `True`.

```python
idade = 20
print(idade >= 18)
```

:::output
True
:::

# Quando a condição é falsa

Com `idade = 15`, a comparação dá `False`, e o Python pula o bloco.

```python
idade = 15
if idade >= 18:
    print("Maior de idade")
```

:::callout{type="note"}
Nada aparece na tela: a condição é falsa, então a linha do `print` não foi executada.
:::

# O recuo define o bloco

O bloco são as linhas **recuadas**, com 4 espaços. A linha sem recuo não faz parte do bloco, e sempre roda.

```python
idade = 20
if idade >= 18:
    print("Maior de idade")
    print("Pode entrar")
print("Fim")
```

:::output
Maior de idade
Pode entrar
Fim
:::

# O mesmo programa, com idade 15

As duas linhas do bloco foram puladas. O "Fim", que está fora do bloco, continuou.

```python
idade = 15
if idade >= 18:
    print("Maior de idade")
    print("Pode entrar")
print("Fim")
```

:::output
Fim
:::

# O outro caminho: else

O `else` ("senão") diz o que fazer quando a condição é falsa. Ele não tem condição, e também termina em dois pontos.

```python
idade = 15
if idade >= 18:
    print("Maior de idade")
else:
    print("Menor de idade")
```

:::output
Menor de idade
:::

# Passo a passo com else

Com `idade = 15`, a condição é falsa. O Python pula a linha 3 e vai para o `else`.

```python
idade = 15
if idade >= 18:
    print("Maior de idade")
else:
    print("Menor de idade")
```

```steps mode=highlight
1:
idade=15

2:
idade=15

5:
idade=15
```

:::output
Menor de idade
:::

# Decidindo com o que a pessoa digita

Juntando com `input` e `int()`, o programa decide a partir do que a pessoa digitou.

```python
idade = int(input("Quantos anos você tem? "))
if idade >= 18:
    print("Maior de idade")
else:
    print("Menor de idade")
```

:::output
Quantos anos você tem? 20
Maior de idade
:::

# Mais de dois caminhos: elif

Quando há mais de duas possibilidades, usamos `elif` ("senão, se"), com uma nova condição.

```python
nota = 7.2
if nota >= 7:
    print("Aprovado")
elif nota >= 5:
    print("Recuperação")
else:
    print("Reprovado")
```

:::output
Aprovado
:::

# Passo a passo com elif

Com `nota = 6`, o primeiro `if` é falso. O `elif` é verdadeiro. O `else` é pulado.

```python
nota = 6
if nota >= 7:
    print("Aprovado")
elif nota >= 5:
    print("Recuperação")
else:
    print("Reprovado")
```

```steps mode=highlight
1:
nota=6

2:
nota=6

4:
nota=6

5:
nota=6
```

:::output
Recuperação
:::

# Só um caminho é executado

Assim que uma condição é verdadeira, o Python executa o bloco dela e **pula todo o resto**, mesmo que outras condições também fossem verdadeiras.

```python
nota = 9
if nota >= 7:
    print("Aprovado")
elif nota >= 5:
    print("Recuperação")
```

:::output
Aprovado
:::

# A ordem das condições importa

Aqui trocamos a ordem. A nota 9 passa na primeira condição, e o programa nunca chega no segundo `elif`.

```python
nota = 9
if nota >= 5:
    print("Recuperação")
elif nota >= 7:
    print("Aprovado")
else:
    print("Reprovado")
```

:::output
Recuperação
:::

# Do mais específico para o mais geral

Comece pela condição mais difícil de satisfazer. A condição `nota >= 7` vem antes de `nota >= 5`.

```python
nota = 9
if nota >= 7:
    print("Aprovado")
elif nota >= 5:
    print("Recuperação")
else:
    print("Reprovado")
```

:::output
Aprovado
:::

# Erro: faltou o dois pontos

Sem os dois pontos no fim do `if`, o Python não entende onde a condição termina.

```python
idade = 20
if idade >= 18
    print("Maior de idade")
```

:::output
File "programa.py", line 2
    if idade >= 18
                  ^
SyntaxError: expected ':'
:::

# Erro: = no lugar de ==

A condição é uma pergunta, então precisa de `==`. O `=` guarda valores, e o Python sugere a correção.

```python
idade = 20
if idade = 18:
    print("Tem 18 anos")
```

:::output
File "programa.py", line 2
    if idade = 18:
       ^^^^^^^^^^
SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?
:::

# Erro: elif sem if

O `elif` e o `else` precisam de um `if` antes deles.

```python
idade = 20
elif idade >= 18:
    print("Maior de idade")
```

:::output
File "programa.py", line 2
    elif idade >= 18:
    ^^^^
SyntaxError: invalid syntax
:::

# Erro: o bloco sem recuo

Depois dos dois pontos, a linha seguinte precisa estar recuada. Esse erro tem o nome próprio `IndentationError`.

```python
idade = 20
if idade >= 18:
print("Maior de idade")
```

:::output
File "programa.py", line 3
    print("Maior de idade")
    ^^^^^
IndentationError: expected an indented block after 'if' statement on line 2
:::

# Lendo o IndentationError

"Indentation" quer dizer recuo. A mensagem diz exatamente o que faltou: um bloco recuado depois do `if` da linha 2.

:::callout{type="tip"}
Use 4 espaços de recuo, sempre. Se o seu editor usa a tecla Tab, ele costuma converter para espaços.
:::

# O que vimos

- `if` executa um bloco só quando a condição é verdadeira
- A linha do `if` termina com dois pontos, e o bloco fica recuado
- `else` cobre o caso em que a condição é falsa
- `elif` adiciona mais caminhos, cada um com sua condição
- Só um caminho executa, e a ordem das condições importa
- `SyntaxError` para dois pontos esquecidos, `=` no lugar de `==` e `elif` sem `if`
- `IndentationError` quando falta o recuo no bloco
