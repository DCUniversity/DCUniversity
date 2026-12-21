# Um texto é uma sequência

Um texto é uma **sequência de caracteres**, na ordem. Cada letra, número, espaço ou símbolo é um caractere. Isso lembra a lista: uma fileira de itens, cada um em uma posição.

```python
nome = "Python"
print(nome)
```

:::output
Python
:::

# Uma caixa para cada caractere

Os caracteres também têm índices, a partir de 0. Veja o texto `"Python"` como uma fileira de caixas.

```list
nome=['P', 'y', 't', 'h', 'o', 'n']
mark=[0]

nome=['P', 'y', 't', 'h', 'o', 'n']
mark=[-1]
```

# Índices em textos

Como nas listas, `texto[0]` é o primeiro caractere, e `texto[-1]` é o último.

```python
nome = "Python"
print(nome[0])
print(nome[-1])
print(nome[2])
```

:::output
P
n
t
:::

# O tamanho do texto: len

O `len()` conta os caracteres, **incluindo espaços**.

```python
print(len("Python"))
print(len("Oi, tudo bem?"))
print(len(""))
```

:::output
6
13
0
:::

# Passando do fim

Como nas listas, um índice que não existe dá erro. O texto `"Python"` tem índices de 0 a 5.

```python
nome = "Python"
print(nome[6])
```

:::output
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    print(nome[6])
          ~~~~^^^
IndexError: string index out of range
:::

# for percorre os caracteres

O `for` funciona com texto: a variável do laço recebe um caractere de cada vez.

```python
for letra in "oi!":
    print(letra)
```

:::output
o
i
!
:::

# Procurar com in

O `in` pergunta se um caractere, ou um pedaço de texto, aparece dentro de outro texto.

```python
nome = "Python"
print("y" in nome)
print("z" in nome)
print("th" in nome)
```

:::output
True
False
True
:::

# Juntar e repetir

O `+` junta textos, e o `*` repete um texto. Os dois já apareceram; agora vemos que também valem para sequências em geral.

```python
print("ab" + "cd")
print("ab" * 3)
print("-" * 10)
```

:::output
abcd
ababab
----------
:::

# Um texto não se altera

Dá para trocar um item de uma lista, mas **não um caractere de um texto**. Um texto é fixo: para mudar, crie outro texto.

```python
nome = "Python"
nome[0] = "J"
```

:::output
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    nome[0] = "J"
    ~~~~^^^
TypeError: 'str' object does not support item assignment
:::

# Fatias: um pedaço do texto

Uma **fatia** pega vários caracteres: `texto[início:fim]`. O início entra, e o fim **não** entra, como no `range`.

```python
nome = "Python"
print(nome[0:2])
print(nome[2:5])
```

:::output
Py
tho
:::

```list
nome=['P', 'y', 't', 'h', 'o', 'n']
mark=[0:2]

nome=['P', 'y', 't', 'h', 'o', 'n']
mark=[2:5]
```

# Começo e fim omitidos

Sem o início, a fatia começa do primeiro caractere. Sem o fim, vai até o último. Um índice negativo conta a partir do fim.

```python
nome = "Python"
print(nome[:3])
print(nome[3:])
print(nome[-2:])
```

:::output
Pyt
hon
on
:::

# Fatias nunca dão erro

Diferente de um índice sozinho, uma fatia que passa do fim apenas termina onde o texto termina. Não há `IndexError`.

```python
nome = "Python"
print(nome[2:100])
print(nome[10:] + "|")
```

:::output
thon
|
:::

# Fatias também valem para listas

Tudo o que vimos de fatias vale para listas, e o resultado é uma lista nova.

```python
notas = [7, 4, 9, 5]
print(notas[1:3])
print(notas[:2])
```

:::output
[4, 9]
[7, 4]
:::

# Um número que não é número

Um CPF tem 11 dígitos, mas **não se faz conta com ele**. Guardamos como texto, e as fatias separam os pedaços.

```python
cpf = "12345678909"
print(cpf[:3] + "." + cpf[3:6] + "." + cpf[6:9] + "-" + cpf[9:])
```

:::output
123.456.789-09
:::

# Escondendo parte do texto

Para mostrar só o final, repetimos o `*` e juntamos a fatia final.

```python
cpf = "12345678909"
print("***.***.***-" + cpf[9:])
```

:::output
***.***.***-09
:::

# Três métodos de texto

Um **método** é uma função que "pertence" ao valor, chamada com um ponto, como o `append()` das listas. Três métodos de texto bastam por enquanto.

```python
print("  oi  ".strip() + "|")
print("Oi".lower())
print("Oi".upper())
```

:::output
oi|
oi
OI
:::

# O que cada método faz

| Método | O que faz |
|---|---|
| `strip()` | Tira os espaços do começo e do fim |
| `lower()` | Põe tudo em minúsculas |
| `upper()` | Põe tudo em maiúsculas |

# Métodos devolvem um texto novo

Como o texto não se altera, o método **devolve outro texto**, e o original continua igual. Para guardar o resultado, atribua a uma variável.

```python
nome = "  Ana  "
limpo = nome.strip()
print(limpo + "|")
print(nome + "|")
```

:::output
Ana|
  Ana  |
:::

# O que vimos

- Um texto é uma sequência de caracteres, com índices a partir de 0
- `len()`, índice negativo, `for` e `in` funcionam como nas listas
- Um caractere de um texto não pode ser trocado: `TypeError`
- Uma fatia `texto[a:b]` vai de a até antes de b; começo e fim podem ficar de fora
- Uma fatia que passa do fim não dá erro
- `strip()`, `lower()` e `upper()` devolvem um texto novo
