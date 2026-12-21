# Sair do laço quando quisermos

Até agora o laço só terminava quando a condição do `while` ficava falsa. O `break` permite sair do laço de **dentro do bloco**, em qualquer momento.

```python
i = 1
while True:
    print(i)
    if i == 3:
        break
    i = i + 1
```

:::output
1
2
3
:::

# while True

A condição `True` nunca fica falsa. Esse laço não termina sozinho: só o `break` o encerra.

```python
while True:
    print("Oi")
    break
```

:::output
Oi
:::

:::callout{type="warning"}
`while True` sem nenhum `break` é um laço infinito. Antes de rodar, confira onde está o `break`.
:::

# break passo a passo

Quando `i` chega a 3, o `if` é verdadeiro, o `break` é executado e o Python sai do laço, **sem terminar o bloco**.

```python
i = 1
while True:
    print(i)
    if i == 3:
        break
    i = i + 1
print("Fim")
```

```steps mode=highlight
1:
i=1

2:
i=1

3:
i=1

4:
i=1

6:
i=2

2:
i=2

3:
i=2

4:
i=2

6:
i=3

2:
i=3

3:
i=3

4:
i=3

5:
i=3

7:
i=3
```

:::output
1
2
3
Fim
:::

# Lendo até uma palavra

Um uso comum: ler valores até a pessoa digitar uma palavra de saída. Só há um `input`, dentro do laço.

```python
while True:
    nome = input("Nome (fim para sair): ")
    if nome == "fim":
        break
    print("Olá,", nome)
```

:::output
Nome (fim para sair): Ana
Olá, Ana
Nome (fim para sair): Caio
Olá, Caio
Nome (fim para sair): fim
:::

# Comparando com o padrão anterior

Antes, líamos o valor antes do laço e no fim do bloco, para testar na condição do `while`. Com `break`, lemos uma vez só.

```python
nome = input("Nome (fim para sair): ")
while nome != "fim":
    print("Olá,", nome)
    nome = input("Nome (fim para sair): ")
```

:::callout{type="note"}
Os dois programas fazem o mesmo. O segundo repete o `input`; o primeiro repete o fim. Escolha o que ficar mais claro.
:::

# Validando com break

Para pedir de novo até a resposta ser válida, o `while True` deixa a mensagem de erro bem perto da leitura.

```python
while True:
    idade = int(input("Idade: "))
    if idade >= 0:
        break
    print("Idade inválida.")
print("Idade registrada:", idade)
```

:::output
Idade: -4
Idade inválida.
Idade: 25
Idade registrada: 25
:::

# Pular uma volta: continue

O `continue` interrompe **só a volta atual** e vai direto para a próxima, sem executar o resto do bloco.

```python
i = 0
while i < 5:
    i = i + 1
    if i == 3:
        continue
    print(i)
```

:::output
1
2
4
5
:::

# continue passo a passo

Quando `i` vale 3, o `continue` pula o `print`. O laço volta ao `while`, e o 3 não aparece na saída.

```python
i = 0
while i < 5:
    i = i + 1
    if i == 3:
        continue
    print(i)
```

```steps mode=highlight
1:
i=0

2:
i=0

3:
i=1

4:
i=1

6:
i=1

2:
i=1

3:
i=2

4:
i=2

6:
i=2

2:
i=2

3:
i=3

4:
i=3

5:
i=3

2:
i=3
```

# Cuidado com o continue

Aqui o `i = i + 1` ficou **depois** do `continue`. Quando `i` vale 3, o contador nunca mais muda.

```python
i = 0
while i < 5:
    if i == 3:
        continue
    print(i)
    i = i + 1
```

:::callout{type="mistake"}
Este programa mostra 0, 1, 2 e depois trava em um laço infinito. Atualize o contador **antes** do `continue`.
:::

# Uma trava de segurança

Se a meta pode nunca ser alcançada, o `break` também protege o programa com um limite de repetições.

```python
saldo = 0
meses = 0
while True:
    saldo = saldo + 100
    meses = meses + 1
    if saldo >= 350 or meses >= 12:
        break
print(meses, saldo)
```

:::output
4 400
:::

# Duas razões para sair

O laço termina em um de dois casos: a meta foi alcançada ou o limite de meses passou. O `or` junta as duas razões em um só `if`.

```python
if saldo >= 350 or meses >= 12:
    break
```

# Quando uma condição simples é melhor

Se há uma razão só para sair, o `while` com condição costuma ficar mais claro que o `while True`.

```python
saldo = 0
meses = 0
while saldo < 350:
    saldo = saldo + 100
    meses = meses + 1
print(meses, saldo)
```

:::output
4 400
:::

# O que vimos

- `break` sai do laço na hora, de dentro do bloco
- `while True` repete para sempre, até um `break`
- Com `break`, uma leitura só serve para parar e para validar
- `continue` pula o resto da volta e vai para a próxima
- Atualize o contador antes do `continue`, para não criar um laço infinito
- Um limite de repetições com `break` protege o programa de nunca terminar
- Com uma única razão para parar, o `while` com condição é mais claro
