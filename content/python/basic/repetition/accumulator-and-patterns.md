# Somando vários valores

Queremos a soma dos números de 1 a 5. Podemos escrever `1 + 2 + 3 + 4 + 5`. Mas e de 1 a 1000?

```python
total = 0
i = 1
while i <= 5:
    total = total + i
    i = i + 1
print(total)
```

:::output
15
:::

# O acumulador

A variável `total` vai **acumulando** a soma: ela começa em 0 e recebe um valor novo a cada volta.

```python
total = total + i
```

:::callout{type="note"}
É o mesmo padrão de `pontos = pontos + 10`, agora repetido dentro de um laço.
:::

# Passo a passo da soma

Vamos até 3 para acompanhar. O `total` cresce a cada volta.

```python
total = 0
i = 1
while i <= 3:
    total = total + i
    i = i + 1
print(total)
```

```steps mode=highlight
1:
total=0

2:
total=0
i=1

3:
total=0
i=1

4:
total=1
i=1

5:
total=1
i=2

3:
total=1
i=2

4:
total=3
i=2

5:
total=3
i=3

3:
total=3
i=3

4:
total=6
i=3

5:
total=6
i=4

3:
total=6
i=4

6:
total=6
i=4
```

# O valor inicial importa

O acumulador começa em 0 porque somar 0 não muda nada. Se começássemos em outro valor, a soma sairia errada.

```python
total = 10
i = 1
while i <= 3:
    total = total + i
    i = i + 1
print(total)
```

:::output
16
:::

# Acumulando um produto

Para multiplicar, o acumulador começa em **1**, não em 0, porque multiplicar por 0 zeraria tudo.

```python
resultado = 1
i = 1
while i <= 5:
    resultado = resultado * i
    i = i + 1
print(resultado)
```

:::output
120
:::

# Contando quantos

Um **contador** conta quantas vezes algo aconteceu. Ele começa em 0 e só aumenta quando a condição é verdadeira.

```python
pares = 0
i = 1
while i <= 10:
    if i % 2 == 0:
        pares = pares + 1
    i = i + 1
print(pares)
```

:::output
5
:::

# Somar e contar juntos

Os dois padrões podem andar juntos no mesmo laço. Cada um é uma variável separada.

```python
soma = 0
quantidade = 0
i = 1
while i <= 4:
    soma = soma + i
    quantidade = quantidade + 1
    i = i + 1
print(soma, quantidade)
```

:::output
10 4
:::

# E se o número de valores não é conhecido?

Até agora o laço terminava em um número fixo. Mas e se a pessoa digita valores e decide quando parar?

```python
total = 0
numero = int(input("Número (0 para parar): "))
while numero != 0:
    total = total + numero
    numero = int(input("Número (0 para parar): "))
print("Total:", total)
```

:::output
Número (0 para parar): 5
Número (0 para parar): 3
Número (0 para parar): 2
Número (0 para parar): 0
Total: 10
:::

# O valor de parada

O `0` aqui é um **valor de parada**: um valor especial que significa "acabou". Ele não entra na soma.

:::callout{type="tip"}
Escolha um valor de parada que a pessoa nunca digitaria como dado de verdade. Para notas, `-1` serve bem.
:::

# Por que o input aparece duas vezes?

O primeiro `input` vem **antes** do laço, para termos um valor para testar. O segundo fica **no fim do bloco**, para ler o próximo valor.

```python
total = 0
numero = int(input("Número (0 para parar): "))
while numero != 0:
    total = total + numero
    numero = int(input("Número (0 para parar): "))
print("Total:", total)
```

```steps mode=highlight
1:
total=0

2:
total=0
numero=5

3:
total=0
numero=5

4:
total=5
numero=5

5:
total=5
numero=3

3:
total=5
numero=3

4:
total=8
numero=3

5:
total=8
numero=0

3:
total=8
numero=0

6:
total=8
numero=0
```

# Calculando a média

A média é a soma dividida pela quantidade. O programa conta quantos valores foram digitados.

```python
soma = 0
quantidade = 0
nota = float(input("Nota (-1 para parar): "))
while nota != -1:
    soma = soma + nota
    quantidade = quantidade + 1
    nota = float(input("Nota (-1 para parar): "))
print("Média:", soma / quantidade)
```

:::output
Nota (-1 para parar): 7
Nota (-1 para parar): 9
Nota (-1 para parar): -1
Média: 8.0
:::

# E se ninguém digitar nada?

Se a primeira nota digitada for `-1`, a quantidade fica 0, e a divisão dá erro.

:::output
Nota (-1 para parar): -1
Traceback (most recent call last):
  File "programa.py", line 8, in <module>
    print("Média:", soma / quantidade)
                    ~~~~~^~~~~~~~~~~~
ZeroDivisionError: division by zero
:::

# Evitando a divisão por zero

Antes de dividir, o programa confere se alguma nota foi digitada.

```python
if quantidade > 0:
    print("Média:", soma / quantidade)
else:
    print("Nenhuma nota digitada")
```

:::output
Nota (-1 para parar): -1
Nenhuma nota digitada
:::

# Repetir até digitar um valor válido

Outro padrão: pedir de novo **enquanto a resposta for inválida**.

```python
idade = int(input("Idade: "))
while idade < 0:
    print("Idade inválida. Tente de novo.")
    idade = int(input("Idade: "))
print("Idade registrada:", idade)
```

:::output
Idade: -5
Idade inválida. Tente de novo.
Idade: 20
Idade registrada: 20
:::

# Mais de uma condição

Se a idade também não pode passar de 120, juntamos as duas condições com `or`: a resposta é inválida se for menor que 0 **ou** maior que 120.

```python
idade = int(input("Idade: "))
while idade < 0 or idade > 120:
    print("Idade inválida. Tente de novo.")
    idade = int(input("Idade: "))
```

:::output
Idade: 200
Idade inválida. Tente de novo.
Idade: 30
:::

# O que vimos

- Um **acumulador** soma (começa em 0) ou multiplica (começa em 1) a cada volta
- Um **contador** conta quantas vezes algo aconteceu
- Um **valor de parada** (sentinela) encerra uma leitura de tamanho desconhecido
- O `input` aparece antes do laço e no fim do bloco
- Antes de dividir pela quantidade, confira se ela não é zero
- Para repetir até a resposta ser válida, use `while` com a condição de resposta inválida
