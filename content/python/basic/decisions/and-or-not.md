# Duas condições de uma vez

Às vezes uma decisão depende de **mais de uma coisa**. Por exemplo: para ser adulto no nosso programa, a idade tem de ser pelo menos 18 e no máximo 65.

```python
idade = 30
if idade >= 18 and idade <= 65:
    print("Adulto")
```

:::output
Adulto
:::

# and: as duas têm de ser verdadeiras

O `and` ("e") junta duas condições. O resultado só é `True` se **as duas** forem verdadeiras.

```python
print(True and True)
print(True and False)
print(False and False)
```

:::output
True
False
False
:::

# and com comparações

Cada lado do `and` é uma comparação completa, e as duas são avaliadas.

```python
print(5 > 3 and 2 > 1)
print(5 > 3 and 2 > 9)
```

:::output
True
False
:::

# or: basta uma ser verdadeira

O `or` ("ou") dá `True` se **pelo menos uma** das duas for verdadeira. Só dá `False` quando as duas são falsas.

```python
print(True or False)
print(False or False)
print(True or True)
```

:::output
True
False
True
:::

# or com comparações

```python
print(5 > 3 or 2 > 9)
print(5 < 3 or 2 > 9)
```

:::output
True
False
:::

# Usando o or em um if

Um ingresso é de meia-entrada para quem tem menos de 12 anos ou mais de 65.

```python
idade = 70
if idade < 12 or idade > 65:
    print("Meia-entrada")
else:
    print("Inteira")
```

:::output
Meia-entrada
:::

# not: inverter

O `not` ("não") troca o valor: `True` vira `False`, e `False` vira `True`.

```python
print(not True)
print(not False)
```

:::output
False
True
:::

# not em uma comparação

O `not` combina com comparações e deixa o código mais legível quando a pergunta é "não é isso?".

```python
idade = 30
print(not idade < 18)
```

:::output
True
:::

# not com parênteses

O `not` vale só para o que vem logo depois dele. Para inverter uma condição inteira, use parênteses.

```python
idade = 30
print(not (idade < 18 or idade > 65))
```

:::output
True
:::

# O que cada um faz

| Operador | Dá True quando | Exemplo |
|----------|----------------|---------|
| `and` | as duas são verdadeiras | `idade >= 18 and idade <= 65` |
| `or` | pelo menos uma é verdadeira | `idade < 12 or idade > 65` |
| `not` | a condição é falsa | `not idade < 18` |

# Qual vem primeiro?

O `not` é avaliado antes do `and`, e o `and` antes do `or`. Esta conta tem um resultado que surpreende.

```python
print(True or False and False)
print((True or False) and False)
```

:::output
True
False
:::

# Parênteses tiram a dúvida

Na primeira linha, o `and` vem antes: `False and False` dá `False`, e `True or False` dá `True`. Na segunda, os parênteses mudam a ordem.

:::callout{type="tip"}
Quando misturar `and` e `or`, use parênteses, mesmo que não sejam obrigatórios. Quem lê (inclusive você) agradece.
:::

# O limite importa: > ou >=?

Quem tem exatamente 18 anos entra na faixa? Depende de usar `>` ou `>=`.

```python
for_adulto_1 = 18 > 18
for_adulto_2 = 18 >= 18
print(for_adulto_1)
print(for_adulto_2)
```

:::output
False
True
:::

# Testando nos limites

Sempre teste os valores **do limite** e os que estão logo ao lado.

```python
idade = 17
print(idade >= 18 and idade <= 65)
idade = 18
print(idade >= 18 and idade <= 65)
idade = 65
print(idade >= 18 and idade <= 65)
idade = 66
print(idade >= 18 and idade <= 65)
```

:::output
False
True
True
False
:::

# Erro: esquecer o primeiro valor

Cada lado do `and` precisa ser uma comparação completa. `<= 65` sozinho não é.

```python
idade = 20
if idade >= 18 and <= 65:
    print("Adulto")
```

:::output
File "programa.py", line 2
    if idade >= 18 and <= 65:
                       ^^
SyntaxError: invalid syntax
:::

# O jeito certo de escrever

Repita a variável: `idade >= 18 and idade <= 65`.

```python
idade = 20
if idade >= 18 and idade <= 65:
    print("Adulto")
```

:::output
Adulto
:::

# O que vimos

- `and` dá `True` só se as duas condições forem verdadeiras
- `or` dá `True` se pelo menos uma for verdadeira
- `not` inverte o valor
- A ordem é `not`, depois `and`, depois `or`; parênteses deixam claro
- Cada lado do `and` e do `or` é uma comparação completa
- Teste sempre os limites: o `>` e o `>=` mudam o resultado
