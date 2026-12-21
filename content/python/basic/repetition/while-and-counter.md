# Repetindo uma ação

Suponha que queremos mostrar a mesma frase três vezes. Dá para copiar a linha. Mas e se fossem mil vezes?

```python
print("Olá")
print("Olá")
print("Olá")
```

:::output
Olá
Olá
Olá
:::

# O while repete um bloco

O `while` ("enquanto") repete um bloco **enquanto uma condição for verdadeira**. Este programa conta de 1 até 3.

```python
contador = 1
while contador <= 3:
    print(contador)
    contador = contador + 1
```

:::output
1
2
3
:::

# As partes do while

É parecido com o `if`: uma condição, dois pontos e um bloco recuado. A diferença é que, no fim do bloco, o Python **volta e testa a condição de novo**.

```python
while contador <= 3:
    print(contador)
    contador = contador + 1
```

1. A palavra `while` e a condição
2. Os dois pontos no fim da linha
3. O bloco recuado, que se repete

# Passo a passo

Cada volta do bloco é uma **repetição**. Acompanhe o `contador` em cada passo.

```python
contador = 1
while contador <= 3:
    print(contador)
    contador = contador + 1
```

```steps mode=highlight
1:
contador=1

2:
contador=1

3:
contador=1

4:
contador=2

2:
contador=2

3:
contador=2

4:
contador=3

2:
contador=3

3:
contador=3

4:
contador=4

2:
contador=4
```

# Quando o while termina

No último passo, `contador` vale 4 e a condição `contador <= 3` é falsa. O Python sai do `while` e segue para a próxima linha depois do bloco.

```python
contador = 1
while contador <= 3:
    print(contador)
    contador = contador + 1
print("Fim")
```

:::output
1
2
3
Fim
:::

# Condição falsa desde o início

O Python testa a condição **antes** da primeira repetição. Se ela já começa falsa, o bloco não roda nenhuma vez.

```python
contador = 10
while contador <= 3:
    print(contador)
    contador = contador + 1
print("Fim")
```

:::output
Fim
:::

# O contador

A variável que muda a cada volta, como o `contador`, é o nosso **contador**. Ele faz o `while` terminar.

```python
contador = contador + 1
```

:::callout{type="note"}
Lembra de `pontos = pontos + 10`? É a mesma ideia: o novo valor vem do antigo mais 1.
:::

# Se esquecermos de atualizar

Aqui falta a linha que muda o contador. A condição nunca fica falsa.

```python
contador = 1
while contador <= 3:
    print(contador)
```

:::output
1
1
1
1
1
1
:::

# Um laço infinito

O programa continua mostrando `1` para sempre. Isso se chama **laço infinito**.

:::callout{type="mistake"}
Se o seu programa não para, aperte Ctrl+C no terminal. O Python interrompe tudo e mostra `KeyboardInterrupt`.
:::

# Contando para trás

O contador também pode diminuir. Aqui começa em 3, e o bloco roda enquanto ele for maior ou igual a 1.

```python
contador = 3
while contador >= 1:
    print(contador)
    contador = contador - 1
```

:::output
3
2
1
:::

# Pulando de dois em dois

Dá para somar mais que 1 a cada volta.

```python
numero = 2
while numero <= 10:
    print(numero)
    numero = numero + 2
```

:::output
2
4
6
8
10
:::

# Um a mais, um a menos

Um erro muito comum é errar por um. Compare `<` com `<=`.

```python
contador = 1
while contador < 3:
    print(contador)
    contador = contador + 1
```

:::output
1
2
:::

# Com <=, o 3 também aparece

O `<=` inclui o limite. Para contar até o 3 inclusive, é este que usamos.

```python
contador = 1
while contador <= 3:
    print(contador)
    contador = contador + 1
```

:::output
1
2
3
:::

# Quantas vezes o bloco roda?

Começando em 0, com `< 3`, o bloco roda 3 vezes, para os valores 0, 1 e 2.

```python
contador = 0
while contador < 3:
    print(contador)
    contador = contador + 1
```

:::output
0
1
2
:::

# Repetindo uma conta

Dentro do bloco, podemos usar o contador em contas. Esta é a tabuada do número digitado.

```python
numero = int(input("Número: "))
i = 1
while i <= 3:
    print(numero, "x", i, "=", numero * i)
    i = i + 1
```

:::output
Número: 7
7 x 1 = 7
7 x 2 = 14
7 x 3 = 21
:::

# O que vimos

- `while` repete um bloco enquanto a condição for verdadeira
- A condição é testada antes de cada repetição
- Um contador, que muda a cada volta, faz o `while` terminar
- Sem atualizar o contador, vira um laço infinito; Ctrl+C interrompe
- `<` e `<=` mudam quantas vezes o bloco roda: cuidado com o "um a mais, um a menos"
- O contador pode ser usado em contas dentro do bloco
