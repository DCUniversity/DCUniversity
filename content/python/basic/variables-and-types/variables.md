# Guardando um valor

Até agora cada `print` mostrava um valor escrito direto no código. Vamos guardar um valor para usar depois.

```python
nome = "Ana"
print(nome)
```

:::output
Ana
:::

# Uma variável é um nome para um valor

A primeira linha guardou o texto `"Ana"` com o nome `nome`. Esse nome é uma **variável**.

```variables
nome='Ana'
```

# O sinal de igual guarda um valor

O `=` não é "igual" como na matemática. Ele diz: "guarde o valor da direita no nome da esquerda". Esse comando se chama **atribuição**.

```python
idade = 20
```

```variables
idade=20
```

# Usando a variável

Depois de criada, podemos usar a variável no lugar do valor.

```python
cidade = "Recife"
print("Moro em", cidade)
```

:::output
Moro em Recife
:::

# Com aspas ou sem aspas?

Aspas mostram o texto. Sem aspas, o Python vai buscar o valor guardado na variável.

```python
cidade = "Recife"
print("cidade")
print(cidade)
```

:::output
cidade
Recife
:::

# Várias variáveis

Podemos ter quantas variáveis quisermos, cada uma com o seu nome.

```python
nome = "Ana"
idade = 20
cidade = "Recife"
```

```variables
nome='Ana'

nome='Ana'
idade=20

nome='Ana'
idade=20
cidade='Recife'
```

# Que nomes posso usar?

Um nome de variável segue algumas regras. Veja um exemplo que está certo.

```python
nome_aluno = "Ana"
nota1 = 9
```

1. Só pode ter letras, números e `_`
2. Não pode começar com número
3. Não pode ter espaço
4. Maiúscula e minúscula são diferentes: `nota` e `Nota` são variáveis diferentes

# Nomes que dão erro

Estes nomes quebram as regras.

```python
1nota = 9
nome aluno = "Ana"
```

:::callout{type="mistake"}
`1nota` começa com número, e `nome aluno` tem um espaço. Os dois dão `SyntaxError`.
:::

# Escolha nomes que expliquem

O Python aceita qualquer nome válido. Quem lê o código, não. Compare as duas versões.

```python
x = 3.5
nota_final = 3.5
```

:::callout{type="tip"}
Um bom nome diz o que a variável guarda. Use letras minúsculas e `_` para separar as palavras.
:::

# O valor pode mudar

Uma variável pode receber outro valor depois. O valor antigo é substituído.

```python
cidade = "Recife"
cidade = "Olinda"
print(cidade)
```

```steps mode=highlight
1:
cidade='Recife'

2:
cidade='Olinda'

3:
cidade='Olinda'
```

:::output
Olinda
:::

# Lendo o passo a passo

Em cada passo, as caixas mostram os valores **depois** de a linha ser executada.

```python
pontos = 10
print(pontos)
pontos = 15
print(pontos)
```

```steps mode=highlight
1:
pontos=10

2:
pontos=10

3:
pontos=15

4:
pontos=15
```

:::output
10
15
:::

# Usando o valor antigo para calcular o novo

À direita do `=`, o Python primeiro calcula. Só depois guarda o resultado.

```python
pontos = 10
pontos = pontos + 5
print(pontos)
```

```steps mode=highlight
1:
pontos=10

2:
pontos=15

3:
pontos=15
```

:::output
15
:::

# Trocar o valor de duas variáveis

Temos duas variáveis, e queremos que uma fique com o valor da outra.

```python
a = 3
b = 8
```

```variables
a=3
b=8
```

# A primeira ideia não funciona

Se copiarmos `b` em `a`, o valor antigo de `a` se perde.

```python
a = 3
b = 8
a = b
b = a
print(a, b)
```

```steps mode=highlight
1:
a=3

2:
a=3
b=8

3:
a=8
b=8

4:
a=8
b=8
```

:::output
8 8
:::

# Guardar um dos valores antes

Usamos uma terceira variável, temporária, para não perder o valor.

```python
a = 3
b = 8
temp = a
a = b
b = temp
print(a, b)
```

```steps mode=highlight
1:
a=3

2:
a=3
b=8

3:
a=3
b=8
temp=3

4:
a=8
b=8
temp=3

5:
a=8
b=3
temp=3
```

:::output
8 3
:::

# Usar antes de criar

Uma variável só existe depois de receber um valor. Antes disso, o Python não a conhece.

```python
print(idade)
idade = 20
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    print(idade)
          ^^^^^
NameError: name 'idade' is not defined
:::

# A ordem importa de novo

Já vimos esse `NameError`. Aqui a solução é criar a variável antes de usá-la.

```python
idade = 20
print(idade)
```

:::output
20
:::

# O que vimos

- Uma variável é um nome para um valor, criado com `=`
- Sem aspas o Python usa o valor guardado; com aspas é só um texto
- Nomes: letras, números e `_`, sem espaço e sem começar com número
- Um bom nome diz o que a variável guarda
- O valor pode mudar, e o novo valor pode usar o antigo
- Para trocar dois valores, usamos uma variável temporária
- Usar uma variável antes de criá-la dá `NameError`
