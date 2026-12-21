# Os padrões das listas, agora em textos

Um texto é uma sequência, como uma lista. Então as receitas que já conhecemos servem: contar, procurar e montar algo novo. Basta percorrer os caracteres com um `for`.

# Contar uma letra

O contador começa em 0 e sobe 1 a cada letra igual à procurada.

```python
texto = "Banana"
contador = 0
for letra in texto:
    if letra == "a":
        contador = contador + 1
print(contador)
```

:::output
3
:::

# Maiúsculas e minúsculas são diferentes

No `"Banana"`, o `B` maiúsculo não é igual a `b`. Para ignorar a diferença, passe o texto por `lower()` antes de comparar.

```python
texto = "Arara"
contador = 0
for letra in texto.lower():
    if letra == "a":
        contador = contador + 1
print(contador)
```

:::output
3
:::

# Contar as vogais

Para contar várias letras, use o `in` com um texto que tem todas as letras procuradas.

```python
texto = "Universidade"
vogais = 0
for letra in texto.lower():
    if letra in "aeiou":
        vogais = vogais + 1
print(vogais)
```

:::output
6
:::

# Uma letra de cada vez

Cada volta do `for` olha um caractere. Aqui, a cada letra, o programa decide se conta ou não.

```python
vogais = 0
for letra in "casa":
    if letra in "aeiou":
        vogais = vogais + 1
```

```steps mode=highlight
1:
vogais=0

2:
vogais=0
letra='c'

3:
vogais=0
letra='c'

2:
vogais=0
letra='a'

3:
vogais=0
letra='a'

4:
vogais=1
letra='a'

2:
vogais=1
letra='s'

3:
vogais=1
letra='s'

2:
vogais=1
letra='a'

3:
vogais=1
letra='a'

4:
vogais=2
letra='a'
```

# Montar um texto novo

Como um texto não se altera, para "mudar" um texto, **montamos outro**. A variável começa vazia, com `""`, e recebe um caractere por vez.

```python
novo = ""
for letra in "Python":
    novo = novo + letra + "-"
print(novo)
```

:::output
P-y-t-h-o-n-
:::

# Tirar algo do texto

Para tirar um caractere, só junte os que sobram. O `if` decide quais entram no texto novo.

```python
novo = ""
for letra in "Ola mundo":
    if letra not in "aeiou":
        novo = novo + letra
print(novo)
```

:::output
Ol mnd
:::

# Inverter um texto

Para inverter, cada letra nova entra **na frente** do que já foi montado. A primeira letra acaba no fim.

```python
invertido = ""
for letra in "casa":
    invertido = letra + invertido
print(invertido)
```

:::output
asac
:::

# Inverter passo a passo

Observe como o texto novo cresce para a esquerda.

```python
invertido = ""
for letra in "abc":
    invertido = letra + invertido
```

```steps mode=highlight
1:
invertido=''

2:
invertido=''
letra='a'

3:
invertido='a'
letra='a'

2:
invertido='a'
letra='b'

3:
invertido='ba'
letra='b'

2:
invertido='ba'
letra='c'

3:
invertido='cba'
letra='c'
```

# Palíndromo

Um **palíndromo** é um texto igual ao seu inverso. Para decidir, inverta o texto e compare com o original.

```python
texto = "Arara"
minusculo = texto.lower()
invertido = ""
for letra in minusculo:
    invertido = letra + invertido
if minusculo == invertido:
    print("É palíndromo")
else:
    print("Não é palíndromo")
```

:::output
É palíndromo
:::

# Checar com uma marca

Para saber se **algum** caractere cumpre uma regra, use uma marca (`True` ou `False`) que começa em `False` e vira `True` quando encontra.

```python
senha = "abc7"
tem_digito = False
for letra in senha:
    if letra in "0123456789":
        tem_digito = True
print(tem_digito)
```

:::output
True
:::

# Letras maiúsculas

Não há uma função pronta para isso no que vimos. Escreva todas as letras maiúsculas em um texto e use o `in`.

```python
maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
tem = False
for letra in "casa Verde":
    if letra in maiusculas:
        tem = True
print(tem)
```

:::output
True
:::

# Comparando duas ideias

Contar usa um número, que sobe. Checar usa uma marca, que vira `True` e nunca volta a `False`. Escolha pelo tipo de pergunta.

| A pergunta | Padrão |
|---|---|
| Quantas vezes aparece? | Contador |
| Aparece alguma vez? | Marca (`True`/`False`) |
| Como fica sem/com mudança? | Texto novo, começando em `""` |

# Cuidado ao zerar a marca

Se a marca é recolocada em `False` dentro do laço, ela esquece o que já encontrou. Crie a marca **antes** do laço.

```python
tem_digito = False
for letra in "a1b":
    tem_digito = False
    if letra in "0123456789":
        tem_digito = True
print(tem_digito)
```

:::output
False
:::

:::callout{type="mistake"}
O dígito `1` foi encontrado, mas a letra `b` zerou a marca de novo. O resultado ficou errado.
:::

# O que vimos

- Contar letras: um contador e um `if` dentro do `for`
- `lower()` ajuda a ignorar maiúsculas
- Um texto novo começa em `""` e recebe caracteres com `+`
- Inverter: cada letra entra na frente do texto novo
- Palíndromo: texto igual ao inverso (depois de `lower()`)
- Checar se existe: uma marca que começa em `False` e vira `True`
- A marca e o contador são criados antes do laço
