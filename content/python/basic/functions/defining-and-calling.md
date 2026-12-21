# O mesmo código, várias vezes

Este programa mostra uma saudação em três momentos. As mesmas duas linhas foram copiadas três vezes.

```python
print("Olá!")
print("Bem-vindo!")
print("Vamos começar.")
print("Olá!")
print("Bem-vindo!")
print("Continuando.")
print("Olá!")
print("Bem-vindo!")
print("Até a próxima.")
```

:::output
Olá!
Bem-vindo!
Vamos começar.
Olá!
Bem-vindo!
Continuando.
Olá!
Bem-vindo!
Até a próxima.
:::

# O problema de copiar

Se a saudação mudar, é preciso achar e editar cada cópia, e é fácil esquecer uma. A solução é escrever o trecho **uma vez**, dar um nome a ele e **chamar** esse nome sempre que precisar. Isso é uma **função**.

# Definindo uma função

A palavra `def` ("definir") cria uma função: o nome, parênteses vazios, dois pontos e o bloco recuado com o que ela faz.

```python
def saudacao():
    print("Olá!")
    print("Bem-vindo!")
```

# As partes do def

Parece um `if` ou um `while`: há uma linha de cabeçalho com dois pontos e um bloco recuado. Mas o bloco não roda agora.

```python
def saudacao():
    print("Olá!")
    print("Bem-vindo!")
```

1. A palavra `def`
2. O nome da função, com as mesmas regras de nome de variável
3. Parênteses (vazios, por enquanto) e dois pontos
4. O corpo recuado: as linhas da função

# Definir não é executar

Escrever o `def` só **ensina** o Python a fazer algo. Este programa define a função, mas não a chama: nada aparece.

```python
def saudacao():
    print("Olá!")
    print("Bem-vindo!")
print("Fim")
```

:::output
Fim
:::

# Chamando a função

Para executar o corpo, **chame** a função: o nome seguido de parênteses.

```python
def saudacao():
    print("Olá!")
    print("Bem-vindo!")

saudacao()
```

:::output
Olá!
Bem-vindo!
:::

# Chamar quantas vezes quiser

Cada chamada executa o corpo inteiro de novo. A função é escrita uma vez e usada várias.

```python
def saudacao():
    print("Olá!")
    print("Bem-vindo!")

print("Vamos começar.")
saudacao()
print("Continuando.")
saudacao()
```

:::output
Vamos começar.
Olá!
Bem-vindo!
Continuando.
Olá!
Bem-vindo!
:::

# Qual linha roda depois de qual

Siga com atenção: o `def` é pulado; a chamada **salta** para dentro da função; ao terminar o corpo, o programa **volta** para a linha seguinte à chamada.

```python
def saudacao():
    print("Olá!")

print("Antes")
saudacao()
print("Depois")
```

```steps mode=highlight
1:

4:

5:

2:

6:
```

:::output
Antes
Olá!
Depois
:::

# Definir antes de chamar

O Python lê o programa de cima para baixo. Uma função precisa estar **definida antes** de ser chamada.

```python
saudacao()

def saudacao():
    print("Olá!")
```

:::output
Traceback (most recent call last):
  File "programa.py", line 1, in <module>
    saudacao()
    ^^^^^^^^
NameError: name 'saudacao' is not defined
:::

# Esquecer os parênteses

Sem os parênteses, o nome da função é apenas citado, e **nada é executado**. Não há erro, e isso engana.

```python
def saudacao():
    print("Olá!")

saudacao
print("Fim")
```

:::output
Fim
:::

# Erros de escrita no def: os dois pontos

Os mesmos erros de sempre aparecem. O primeiro é esquecer os dois pontos.

```python
def saudacao()
    print("Olá!")
```

:::output
  File "programa.py", line 1
    def saudacao()
                  ^
SyntaxError: expected ':'
:::

# Erros de escrita no def: o recuo

O segundo é esquecer o recuo do bloco.

```python
def saudacao():
print("Olá!")
```

:::output
  File "programa.py", line 2
    print("Olá!")
    ^^^^^
IndentationError: expected an indented block after function definition on line 1
:::

# Nome escrito diferente

O Python diferencia maiúsculas de minúsculas. `Saudacao` e `saudacao` são nomes diferentes.

```python
def saudacao():
    print("Olá!")

Saudacao()
```

:::output
Traceback (most recent call last):
  File "programa.py", line 4, in <module>
    Saudacao()
    ^^^^^^^^
NameError: name 'Saudacao' is not defined. Did you mean: 'saudacao'?
:::

# Uma mudança, todas as chamadas

Se a saudação mudar, basta editar o corpo da função, em um só lugar. Todas as chamadas passam a usar a versão nova.

```python
def saudacao():
    print("Oi, que bom ver você!")

saudacao()
saudacao()
```

:::output
Oi, que bom ver você!
Oi, que bom ver você!
:::

# Funções que usam funções

O corpo de uma função pode chamar outras funções, desde que elas existam quando a chamada acontecer.

```python
def separador():
    print("=" * 20)

def titulo():
    separador()
    print("RELATÓRIO")
    separador()

titulo()
```

:::output
====================
RELATÓRIO
====================
:::

# O que vimos

- Uma função dá nome a um trecho de código para usá-lo várias vezes
- `def nome():` e um bloco recuado definem a função, mas não a executam
- `nome()` chama a função e executa o corpo
- Depois do corpo, o programa volta para a linha seguinte à chamada
- A função tem de ser definida antes de ser chamada: `NameError`
- Sem parênteses, a função não é chamada
- Uma função pode chamar outra
