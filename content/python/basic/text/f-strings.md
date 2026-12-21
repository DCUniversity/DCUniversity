# Montar frases com valores

Para misturar texto e valores, usamos vírgulas ou `+` com `str()`. Funciona, mas cansa: vírgulas e aspas por toda parte.

```python
nome = "Ana"
idade = 20
print("Nome:", nome, "Idade:", idade)
print("Nome: " + nome + " Idade: " + str(idade))
```

:::output
Nome: Ana Idade: 20
Nome: Ana Idade: 20
:::

# f-string: o texto com um f na frente

Um **f-string** é um texto com a letra `f` antes das aspas. Dentro dele, o que está entre chaves `{ }` é substituído pelo valor da variável.

```python
nome = "Ana"
idade = 20
print(f"Nome: {nome} Idade: {idade}")
```

:::output
Nome: Ana Idade: 20
:::

# As partes do f-string

O texto continua igual; só os pedaços entre chaves são trocados. Não é preciso `str()`, nem vírgulas, nem `+`.

```python
print(f"Nome: {nome} Idade: {idade}")
```

1. A letra `f` colada nas aspas
2. O texto fixo, escrito como sempre
3. Os pedaços entre chaves, trocados pelo valor

# Sem o f, nada é trocado

Se esquecer o `f`, o Python mostra as chaves e o nome, exatamente como escritos.

```python
nome = "Ana"
print("Olá {nome}")
print(f"Olá {nome}")
```

:::output
Olá {nome}
Olá Ana
:::

# Contas dentro das chaves

Entre as chaves cabe qualquer expressão: uma conta, uma chamada de função ou de método.

```python
nome = "Ana"
idade = 20
print(f"Daqui a 5 anos: {idade + 5}")
print(f"{nome.upper()} tem {len(nome)} letras")
```

:::output
Daqui a 5 anos: 25
ANA tem 3 letras
:::

# Casas decimais: :.2f

Depois de uma expressão numérica, os dois pontos e um código dizem **como mostrar**. O `:.2f` mostra um `float` com 2 casas decimais.

```python
preco = 7.5
print(f"Preço: {preco}")
print(f"Preço: {preco:.2f}")
```

:::output
Preço: 7.5
Preço: 7.50
:::

# O que significa .2f

O número depois do ponto é a quantidade de casas. O `f` quer dizer "número com casas decimais". O Python **arredonda** para essas casas.

```python
x = 2 / 3
print(f"{x:.1f}")
print(f"{x:.2f}")
print(f"{x:.0f}")
print(f"{10:.2f}")
```

:::output
0.7
0.67
1
10.00
:::

# Conta e formato juntos

A conta e o formato cabem na mesma chave. O formato vem depois de tudo.

```python
preco = 7.5
print(f"Total: {preco * 3:.2f}")
```

:::output
Total: 22.50
:::

# Resolvendo o 0.1 + 0.2

Os `float` guardam valores aproximados, e isso aparece em contas simples. Mostrar com `.2f` esconde o ruído.

```python
print(0.1 + 0.2)
print(f"{0.1 + 0.2:.2f}")
```

:::output
0.30000000000000004
0.30
:::

# Aspas dentro do f-string

Para mostrar aspas dentro de um texto, use o outro tipo de aspas por fora. Isso vale para qualquer texto, e vale com f-strings.

```python
nome = "Ana"
print(f"Ela disse: '{nome}'")
print(f'Ele disse: "{nome}"')
```

:::output
Ela disse: 'Ana'
Ele disse: "Ana"
:::

# Mostrar as chaves de verdade

Para mostrar uma chave, escreva-a dobrada. `{{` vira `{` e `}}` vira `}`.

```python
print(f"Chaves: {{nome}}")
```

:::output
Chaves: {nome}
:::

# Erro: chave aberta

Abrir uma chave e não fechar dá um `SyntaxError`, e o programa nem começa.

```python
print(f"Oi {nome")
```

:::output
  File "programa.py", line 1
    print(f"Oi {nome")
                    ^
SyntaxError: f-string: expecting '}'
:::

# Erro: nome que não existe

Se a variável entre chaves não existe, é um `NameError`, como em qualquer outro lugar.

```python
print(f"Oi {nome}")
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    print(f"Oi {nome}")
                ^^^^
NameError: name 'nome' is not defined
:::

# Erro: formato que não combina

O código `d` serve para números inteiros. Com um `float`, é um `ValueError`. Para números com casas, use `f`.

```python
x = 7.5
print(f"{x:.2d}")
```

:::output
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    print(f"{x:.2d}")
            ^^^^^^^
ValueError: Unknown format code 'd' for object of type 'float'
:::

# Comparando as três formas

Todas mostram o mesmo resultado. O f-string é a mais curta e a mais fácil de ler.

```python
nome = "Ana"
idade = 20
print("Nome:", nome, "Idade:", idade)
print("Nome: " + nome + " Idade: " + str(idade))
print(f"Nome: {nome} Idade: {idade}")
```

:::output
Nome: Ana Idade: 20
Nome: Ana Idade: 20
Nome: Ana Idade: 20
:::

# O que vimos

- `f"..."` troca o que está entre chaves pelo valor
- Dentro das chaves cabe uma variável ou uma conta
- Sem o `f`, as chaves aparecem como texto
- `{valor:.2f}` mostra um número com 2 casas, arredondando
- Chaves dobradas mostram chaves de verdade
- Erros comuns: chave aberta (`SyntaxError`), nome inexistente (`NameError`) e formato errado (`ValueError`)
