# Erros acontecem

Todo programador vê erros o tempo todo. Um erro não é um fracasso: é o Python te contando o que ele não entendeu.

- Erros são normais, e acontecem com todo mundo
- A mensagem de erro é uma informação, não uma bronca
- Neste deck vamos aprender a ler essa informação

# Um erro na prática

Este programa tem um problema. A mensagem de erro aparece no mesmo lugar da saída, no lugar do resultado. Aqui o arquivo se chama `programa.py`; no seu computador aparece o nome do seu arquivo.

```python
print("Olá")
print("Oi)
print("Tchau")
```

:::output
File "programa.py", line 2
    print("Oi)
          ^
SyntaxError: unterminated string literal (detected at line 2)
:::

# Três pistas dentro da mensagem

Uma mensagem de erro costuma ter três partes.

:::output
File "programa.py", line 2
    print("Oi)
          ^
SyntaxError: unterminated string literal (detected at line 2)
:::

1. O número da linha onde o Python encontrou o problema
2. A própria linha de código, com uma seta mostrando o ponto
3. O tipo do erro e uma explicação, na última linha

# Comece pela última linha

O tipo do erro vem antes dos dois pontos. A explicação vem depois.

:::output
SyntaxError: unterminated string literal (detected at line 2)
:::

Em português: "erro de sintaxe: texto sem fim". Ou seja, abrimos as aspas e não fechamos.

# Dois tipos de erro para começar

Existem muitos tipos de erro. Por enquanto vamos conhecer dois: o código escrito de um jeito que o Python não entende, e um nome que o Python não conhece.

::::cards
:::card{name="Erro de sintaxe" code="SyntaxError"}
print("Oi
:::
:::card{name="Erro de nome" code="NameError"}
pritn
:::
::::

# Erro de sintaxe: aspas que não fecham

Abrimos o texto com aspas e esquecemos de fechar.

```python
print("Oi)
```

:::output
File "programa.py", line 1
    print("Oi)
          ^
SyntaxError: unterminated string literal (detected at line 1)
:::

# Consertando as aspas

Fechamos o texto com as aspas que faltavam, e o erro some.

```python
print("Oi")
```

:::output
Oi
:::

# Erro de sintaxe: parêntese que não fecha

Agora as aspas estão certas, mas faltou fechar o parêntese.

```python
print("Oi"
```

:::output
File "programa.py", line 1
    print("Oi"
         ^
SyntaxError: '(' was never closed
:::

# A seta aponta para onde o problema começa

Repare que a seta está embaixo do parêntese que abriu e não fechou. A mensagem diz: "o `(` nunca foi fechado".

```python
print("Oi")
```

:::output
Oi
:::

# Parêntese a mais

O contrário também acontece: um parêntese que sobra.

```python
print("Bom dia"))
```

:::output
File "programa.py", line 1
    print("Bom dia"))
                    ^
SyntaxError: unmatched ')'
:::

:::callout{type="tip"}
`unmatched` quer dizer "sem par". Ou seja: tem um `)` que não tem um `(` correspondente.
:::

# Com erro de sintaxe, nada roda

Veja este programa, com o erro na linha 2. A linha 1 está certa.

```python
print("Olá")
print("Oi"
print("Tchau")
```

:::output
File "programa.py", line 2
    print("Oi"
         ^
SyntaxError: '(' was never closed
:::

O Python lê o programa inteiro antes de executar qualquer coisa. Como ele não entendeu a linha 2, **nem o "Olá" da linha 1 apareceu**.

# Erro de nome: escrever errado

Agora um erro de outro tipo. Aqui a sintaxe está certa, mas escrevemos `pritn` em vez de `print`.

```python
pritn("Oi")
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    pritn("Oi")
    ^^^^^
NameError: name 'pritn' is not defined. Did you mean: 'print'?
:::

# O Python tenta ajudar

Muitas vezes ele sugere o nome certo, depois de "Did you mean". Vale ler essa dica.

:::output
NameError: name 'pritn' is not defined. Did you mean: 'print'?
:::

:::callout{type="tip"}
"Did you mean" quer dizer "você quis dizer". A sugestão nem sempre está certa, mas é um bom começo.
:::

# Erro de nome: texto sem aspas

Lembra que o texto vai entre aspas? Sem elas, o Python acha que `Oi` é o nome de alguma coisa.

```python
print(Oi)
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    print(Oi)
          ^^
NameError: name 'Oi' is not defined
:::

# Consertando o nome

Colocamos as aspas de volta.

```python
print("Oi")
```

:::output
Oi
:::

# O programa roda até o erro

Com `NameError`, o programa roda **até chegar** na linha com problema. O que veio antes aparece.

```python
print("Olá")
pritn("Oi")
print("Tchau")
```

:::output
Olá
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    pritn("Oi")
    ^^^^^
NameError: name 'pritn' is not defined. Did you mean: 'print'?
:::

# E o "Tchau"?

O "Tchau" não apareceu: o programa parou na linha 2, na hora do erro.

:::callout{type="note"}
Erro de sintaxe: o programa nem começa. Erro de nome: o programa roda até a linha do erro e para.
:::

# O Print com P maiúsculo

Lembra do `Print` do deck anterior? Agora sabemos o que o Python diz sobre ele.

```python
Print("Oi")
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    Print("Oi")
    ^^^^^
NameError: name 'Print' is not defined. Did you mean: 'print'?
:::

Para o Python, `Print` e `print` são nomes diferentes. E só `print` existe.

# Leia de baixo para cima

Quando a mensagem tem várias linhas, comece pela última: ela diz o que aconteceu. Depois suba até encontrar o número da linha.

:::output
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    pritn("Oi")
    ^^^^^
NameError: name 'pritn' is not defined. Did you mean: 'print'?
:::

# Um exercício rápido

Olhe o código e a mensagem de erro.

```python
print("Bom dia")
print(Maria)
```

:::output
Bom dia
Traceback (most recent call last):
  File "programa.py", line 2, in <module>
    print(Maria)
          ^^^^^
NameError: name 'Maria' is not defined
:::

# Qual é o erro?

:::text
Qual é o tipo do erro e como conserto?
:::

# A resposta

É um `NameError`: o Python acha que `Maria` é um nome. O texto precisa de aspas.

```python
print("Bom dia")
print("Maria")
```

:::output
Bom dia
Maria
:::

# A rotina quando aparece um erro

Sempre que aparecer uma mensagem de erro, siga estes passos.

1. Leia a última linha: qual é o tipo do erro?
2. Olhe o número da linha, e a seta, na mensagem
3. Olhe essa linha no código e procure o problema
4. Conserte uma coisa só e rode de novo

:::callout{type="tip"}
Se o erro mudou, você avançou. Cada erro novo é uma pista nova.
:::

# O que vimos

- Um erro é uma informação, e aprender a lê-lo é uma habilidade
- A mensagem tem a linha do problema e, na última linha, o tipo do erro
- `SyntaxError`: o Python não entende como o código foi escrito (aspas ou parênteses sem par)
- `NameError`: o Python não conhece o nome (escrito errado, ou texto sem aspas)
- Com erro de sintaxe nada roda, e com erro de nome o programa roda até a linha do erro
- A rotina: leia a última linha, ache a linha, conserte uma coisa e rode de novo
