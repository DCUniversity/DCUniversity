# Perguntas de sim ou não

Podemos pedir ao Python que compare dois valores. A resposta é sempre uma de duas: verdadeiro ou falso.

```python
print(5 > 3)
print(5 < 3)
```

:::output
True
False
:::

# True e False

`True` (verdadeiro) e `False` (falso) são valores, como `5` e `"Ana"`. Eles têm um tipo próprio, o `bool`.

```python
print(type(True))
```

:::output
<class 'bool'>
:::

# Os seis comparadores

| Operador | Pergunta | Exemplo |
|----------|----------|---------|
| `==` | é igual a? | `5 == 5` |
| `!=` | é diferente de? | `5 != 6` |
| `<` | é menor que? | `3 < 5` |
| `>` | é maior que? | `3 > 5` |
| `<=` | é menor ou igual a? | `5 <= 5` |
| `>=` | é maior ou igual a? | `5 >= 6` |

# Igual: ==

Dois sinais de igual perguntam se os valores são iguais.

```python
print(5 == 5)
print(5 == 6)
```

:::output
True
False
:::

# Diferente: !=

O `!=` é o contrário do `==`: é verdadeiro quando os valores são diferentes.

```python
print(5 != 6)
print(5 != 5)
```

:::output
True
False
:::

# Menor e maior

```python
print(3 < 5)
print(3 > 5)
```

:::output
True
False
:::

# Com o limite incluído

O `<=` e o `>=` também aceitam valores **iguais**. Compare o `5 < 5` com o `5 <= 5`.

```python
print(5 < 5)
print(5 <= 5)
print(5 >= 6)
```

:::output
False
True
False
:::

# Comparando variáveis

Como nas contas, o Python troca cada variável pelo valor guardado.

```python
idade = 20
print(idade >= 18)
print(idade == 18)
```

```steps mode=highlight
1:
idade=20

2:
idade=20

3:
idade=20
```

:::output
True
False
:::

# Contas dentro da comparação

As contas são feitas antes da comparação.

```python
print(2 + 3 == 5)
print(10 % 2 == 0)
```

:::output
True
True
:::

# Um sinal de igual guarda, dois perguntam

O `=` guarda um valor numa variável. O `==` pergunta se dois valores são iguais, e não guarda nada.

```python
idade = 18
print(idade == 18)
```

:::output
True
:::

:::callout{type="mistake"}
Confundir `=` com `==` é um dos erros mais comuns de quem está começando. Um guarda, o outro pergunta.
:::

# Comparando textos

`==` e `!=` também funcionam com textos.

```python
print("ana" == "ana")
print("ana" != "bia")
```

:::output
True
True
:::

# Maiúsculas importam

Para o Python, `"ana"` e `"Ana"` são textos diferentes.

```python
print("ana" == "Ana")
```

:::output
False
:::

# Texto e número nunca são iguais

O texto `"5"` e o número `5` são de tipos diferentes, então a comparação dá falso.

```python
print("5" == 5)
print(5 == 5.0)
```

:::output
False
True
:::

# Mas um int e um float podem ser

`5` e `5.0` são do tipo `int` e `float`, mas representam o mesmo número. Para o `==`, são iguais.

```python
print(5 == 5.0)
print(7 >= 7.0)
```

:::output
True
True
:::

# Comparando com < e texto com número

O `<` precisa de dois valores que possam ser colocados em ordem. Um texto e um número não podem.

```python
print("5" < 10)
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    print("5" < 10)
          ^^^^^^^^
TypeError: '<' not supported between instances of 'str' and 'int'
:::

# Lendo esse TypeError

"Não suportado entre instâncias de `str` e `int`": o `<` não sabe comparar um texto com um número.

:::callout{type="tip"}
Quando o valor vem de `input`, ele é um texto. Converta com `int()` ou `float()` antes de usar `<`, `>`, `<=` ou `>=`.
:::

# Guardando o resultado

O resultado de uma comparação é um valor, e podemos guardá-lo numa variável.

```python
idade = 20
maior_de_idade = idade >= 18
print(maior_de_idade)
```

```steps mode=highlight
1:
idade=20

2:
idade=20
maior_de_idade=True

3:
idade=20
maior_de_idade=True
```

:::output
True
:::

# O que vimos

- Uma comparação dá `True` ou `False`, valores do tipo `bool`
- Os comparadores são `==`, `!=`, `<`, `>`, `<=` e `>=`
- `=` guarda um valor; `==` pergunta se dois valores são iguais
- Textos também se comparam com `==` e `!=`, e maiúsculas importam
- Texto e número nunca são iguais; comparar com `<` dá `TypeError`
- O resultado de uma comparação pode ser guardado numa variável
