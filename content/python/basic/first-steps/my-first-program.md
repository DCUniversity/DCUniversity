# Bem-vindo ao Python

Neste curso você vai aprender a dar instruções a um computador.

- A linguagem que vamos usar é o **Python**
- Ela é usada de verdade: em sites, em análise de dados e em pesquisa científica
- E é uma das linguagens mais fáceis de ler

# Antes de explicar, vamos ver um programa

Este é um programa inteiro. Tem uma linha só.

```python
print("Olá, mundo!")
```

:::output
Olá, mundo!
:::

# Um programa é uma lista de instruções

O computador lê as instruções uma de cada vez, de cima para baixo, e faz exatamente o que cada uma diz.

```python
print("Primeiro")
print("Segundo")
print("Terceiro")
```

```steps mode=highlight
1:

2:

3:
```

:::output
Primeiro
Segundo
Terceiro
:::

# E se a ordem fosse outra?

:::text
O que aparece na tela se trocarmos a primeira e a última linha?
:::

# A ordem importa

Trocamos as linhas de lugar, e a saída mudou junto.

```python
print("Terceiro")
print("Segundo")
print("Primeiro")
```

:::output
Terceiro
Segundo
Primeiro
:::

# Código e saída são coisas diferentes

O **código** é o que a gente escreve. A **saída** é o que o computador mostra quando executa o código.

```python
print("Bom dia")
```

:::output
Bom dia
:::

:::callout{type="note"}
Para mudar a saída, a gente muda o código. Nunca o contrário.
:::

# O print mostra algo na tela

A instrução `print` mostra na tela o que estiver dentro dos parênteses.

```python
print("Bom dia")
```

:::output
Bom dia
:::

# Texto vai entre aspas

As aspas avisam ao Python: "isto aqui é um texto". Elas não aparecem na saída.

```python
print("Boa tarde")
```

:::output
Boa tarde
:::

# Como mostrar o seu nome?

:::text
Como você escreveria um programa que mostra o seu nome na tela?
:::

# Mostrando um nome

Trocamos o texto dentro das aspas e pronto.

```python
print("Ana")
```

:::output
Ana
:::

# Vários valores em um print

Um único `print` pode mostrar mais de uma coisa. Separamos cada uma com uma vírgula.

```python
print("Idade:", 20)
```

:::output
Idade: 20
:::

# Um espaço aparece sozinho

O Python coloca um espaço entre os valores. Não precisamos escrevê-lo.

```python
print("Brasil", 2, "x", 1, "Argentina")
```

:::output
Brasil 2 x 1 Argentina
:::

# Vamos conferir o que vimos

:::text
Em `print("a", "b")`, quantas coisas aparecem e o que separa uma da outra?
:::

# Duas coisas, separadas por um espaço

O `print` mostra o que está dentro dos parênteses. A vírgula separa os valores, e o Python coloca o espaço.

```python
print("a", "b")
```

:::output
a b
:::

# Comentários

Tudo o que vem depois de um `#` é um comentário. É uma anotação para quem lê o código. O computador ignora.

```python
# Mostra uma saudação
print("Olá!")
```

:::output
Olá!
:::

# O comentário não aparece na saída

Ele existe só para as pessoas, inclusive para você daqui a um mês.

```python
# Mostra uma saudação
print("Olá!")
```

:::output
Olá!
:::

# Comentário no fim da linha

Um comentário também pode vir depois de uma instrução, na mesma linha.

```python
print("Olá!")  # este texto é ignorado
```

:::output
Olá!
:::

# O computador é exato

Ele faz exatamente o que está escrito. Se algo for diferente, ele não adivinha.

```python
print("Oi")
```

:::output
Oi
:::

# Letra maiúscula importa

Com um `P` maiúsculo, o Python não reconhece a instrução e mostra um erro.

```python
Print("Oi")
```

:::callout{type="mistake"}
`Print` e `print` são coisas diferentes para o Python.
:::

# Pontuação também importa

Aqui faltou fechar o parêntese. Mais uma vez, o Python não adivinha.

```python
print("Oi"
```

:::callout{type="note"}
Quando o Python não entende, ele mostra um erro. No próximo deck vamos aprender a ler esses erros.
:::

# Um pequeno experimento

Este é o programa de partida. Rode no seu computador e mude uma coisa de cada vez.

```python
print("Olá, Maria!")
```

:::output
Olá, Maria!
:::

# Experimento 1: trocar o nome

Só o nome mudou no código, e só o nome mudou na saída.

```python
print("Olá, João!")
```

:::output
Olá, João!
:::

# Experimento 2: trocar a saudação

Agora trocamos a saudação. O resto ficou igual.

```python
print("Bom dia, Maria!")
```

:::output
Bom dia, Maria!
:::

:::callout{type="tip"}
Mude uma coisa de cada vez. Assim você sabe o que causou cada diferença.
:::

# Um programa pode ser difícil de ler

Este programa está certo. Mas repare como as linhas parecem todas iguais.

```python
print("Nome: Ana")
print("Idade: 20")
print("Curso: Direito")
print("Cidade: Recife")
print("Fim")
```

# O mesmo programa, organizado

Colocamos linhas em branco para separar as ideias.

```python
print("Nome: Ana")
print("Idade: 20")

print("Curso: Direito")
print("Cidade: Recife")

print("Fim")
```

# O programa mudou?

:::text
As linhas em branco mudam o que aparece na tela?
:::

# Não, a saída é a mesma

As linhas em branco só existem no código. Elas ajudam quem lê, e não mudam o programa.

:::output
Nome: Ana
Idade: 20
Curso: Direito
Cidade: Recife
Fim
:::

# Três regras de organização

Um código organizado é mais fácil de ler e de consertar.

1. Uma instrução por linha
2. Linhas que tratam da mesma coisa ficam juntas
3. Uma linha em branco separa duas ideias diferentes

# O que vimos

- Um programa é uma lista de instruções, seguidas de cima para baixo
- Código e saída são coisas diferentes
- `print` mostra algo na tela, e o texto vai entre aspas
- A vírgula mostra vários valores em um só `print`
- O `#` começa um comentário, que o computador ignora
- O Python é exato: maiúsculas e pontuação importam
- Um código bem organizado é mais fácil de ler
