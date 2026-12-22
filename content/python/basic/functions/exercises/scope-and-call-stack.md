# O que o programa mostra?

Sem rodar, diga o que o programa abaixo mostra. Depois, escreva-o, rode e confira.

```python
x = 5

def f(x):
    x = x + 1
    return x

y = f(x)
print(x, y)

def g():
    n = 3
    return n

n = 10
print(g(), n)
```

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
5 6
3 10
```

Escreva em um comentário por que o `x` global continua valendo 5.

# Volume do cubo

Escreva um programa com a função `area_face(lado)`, que devolve a área de uma face (lado vezes lado), e a função `volume(lado)`, que **chama** `area_face` e devolve o volume (a área da face vezes o lado). O programa lê o lado (número inteiro) e mostra o volume.

## Entrada

A entrada tem uma linha, com o lado do cubo.

## Saída

A saída é uma linha, no formato `Volume: 27`.

## Exemplos

### Exemplo 1

**Entrada:** 3

**Saída:**

```text
Volume: 27
```

### Exemplo 2

**Entrada:** 1

**Saída:**

```text
Volume: 1
```

## Começo

Defina area_face(lado) e volume(lado), que chama area_face, leia o lado com input(), sem mensagem dentro dos parênteses, e mostre o volume.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
Volume: 0
```

### Teste 2

**Entrada:** 10

**Saída:**

```text
Volume: 1000
```

## Verificações

- define a função `area_face(lado)`
- define a função `volume(lado)`

# Preço com imposto

Escreva um programa com a função `imposto(preco)`, que devolve 10% do preço, e a função `preco_final(preco)`, que **chama** `imposto` e devolve o preço mais o imposto. O programa lê o preço e mostra o preço final com duas casas decimais.

## Entrada

A entrada tem uma linha, com o preço (pode ter ponto decimal).

## Saída

A saída é uma linha.

## Exemplos

### Exemplo 1

**Entrada:** 100

**Saída:**

```text
Preço final: R$ 110.00
```

### Exemplo 2

**Entrada:** 9.5

**Saída:**

```text
Preço final: R$ 10.45
```

## Começo

Defina imposto(preco) e preco_final(preco), que chama imposto, leia o preço com input(), sem mensagem dentro dos parênteses, e mostre o preço final.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
Preço final: R$ 0.00
```

### Teste 2

**Entrada:** 19.99

**Saída:**

```text
Preço final: R$ 21.99
```

## Verificações

- define a função `imposto(preco)`
- define a função `preco_final(preco)`

# Desenhe a pilha

Considere o programa abaixo. Escreva-o, rode e confira a saída. Depois, em comentários no código, desenhe a pilha de chamadas no momento em que a função `c` está rodando: quais quadros existem e quais variáveis cada um tem.

```python
def c(n):
    return n + 1

def b(n):
    r = c(n)
    return r * 2

def a(n):
    s = b(n)
    return s + 10

print(a(3))
```

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída é uma linha, com o resultado.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
18
```

No momento em que `c` roda, a pilha tem os quadros principal, `a`, `b` e `c`, e cada um tem o seu `n`.

# Acumulando sem global

O programa abaixo tenta somar em uma variável global e dá `UnboundLocalError`. Reescreva-o para que a função receba o total e o valor por parâmetros e **devolva** o novo total. O programa lê dois números e mostra a soma.

```python
total = 0

def somar(n):
    total = total + n

somar(5)
```

## Entrada

A entrada tem duas linhas, cada uma com um número inteiro.

## Saída

A saída é uma linha, com a soma.

## Exemplos

### Exemplo 1

**Entrada:**

```text
5
7
```

**Saída:**

```text
12
```

## Começo

```python
total = 0

def somar(n):
    total = total + n

somar(5)
```

## Testes

### Teste 1

**Entrada:**

```text
0
0
```

**Saída:**

```text
0
```

### Teste 2

**Entrada:**

```text
-5
5
```

**Saída:**

```text
0
```

### Teste 3

**Entrada:**

```text
100
-1
```

**Saída:**

```text
99
```

## Verificações

- usa `return`

# Mini-projeto: Salário líquido

Escreva um programa que calcule o salário líquido de um trabalhador, a partir do salário bruto mensal, com funções que chamam outras funções. Este é um exercício de ensino, e não um aconselhamento tributário: as regras abaixo são as de 2026, simplificadas (só o salário mensal, sem dependentes e sem outros descontos), e as tabelas mudam com o tempo. Confira as tabelas em fontes oficiais antes de usar os valores para qualquer outra finalidade.

**Regras de 2026 usadas neste exercício:**

1. **INSS** (previdência), progressivo: cada alíquota vale **só para a parte do salário dentro da faixa**. Acima do teto de 8475.55, a contribuição para de crescer.

| Faixa do salário | Alíquota |
|---|---|
| Até 1621.00 | 7,5% |
| De 1621.01 até 2902.84 | 9% |
| De 2902.85 até 4354.27 | 12% |
| De 4354.28 até 8475.55 | 14% |

2. **Base de cálculo** do imposto de renda: o salário bruto menos o **maior** entre o INSS e o desconto simplificado de 607.20.

3. **Tabela do imposto de renda**, sobre a base: imposto = base × alíquota − dedução.

| Base de cálculo | Alíquota | Dedução |
|---|---|---|
| Até 2428.80 | isento | |
| De 2428.81 até 2826.65 | 7,5% | 182.16 |
| De 2826.66 até 3751.05 | 15% | 394.16 |
| De 3751.06 até 4664.68 | 22,5% | 675.49 |
| Acima de 4664.68 | 27,5% | 908.73 |

4. **Redução mensal**, que diminui o imposto, calculada sobre o salário **bruto**: até 5000.00, a redução é de até 312.89 (nunca mais que o imposto); de 5000.01 até 7350.00, a redução é `978.62 − 0.133145 × bruto`; acima de 7350.00, é zero. A redução nunca fica abaixo de zero nem passa do valor do imposto.

5. **Salário líquido** = bruto − INSS − (imposto − redução).

## Entrada

A entrada tem uma linha, com o salário bruto (número que pode ter ponto decimal). Os programas deste exercício leem com `input()`, com a mensagem `Salário bruto: `.

## Saída

A saída tem a pergunta e quatro linhas, com os valores em reais, duas casas decimais, **sem arredondar nenhum valor no meio das contas**.

## Exemplos

### Exemplo 1

**Entrada:** 3000

**Saída:**

```text
Salário bruto: 3000
INSS: R$ 248.60
Base de cálculo: R$ 2392.80
Imposto de renda: R$ 0.00
Salário líquido: R$ 2751.40
```

### Exemplo 2

**Entrada:** 6000

**Saída:**

```text
Salário bruto: 6000
INSS: R$ 641.51
Base de cálculo: R$ 5358.49
Imposto de renda: R$ 385.10
Salário líquido: R$ 4973.38
```

### Exemplo 3

**Entrada:** 10000

**Saída:**

```text
Salário bruto: 10000
INSS: R$ 988.09
Base de cálculo: R$ 9011.91
Imposto de renda: R$ 1569.54
Salário líquido: R$ 7442.36
```

### Exemplo 4

**Entrada:** 1500

**Saída:**

```text
Salário bruto: 1500
INSS: R$ 112.50
Base de cálculo: R$ 892.80
Imposto de renda: R$ 0.00
Salário líquido: R$ 1387.50
```

## Requisitos

1. `previdencia(bruto)` devolve o INSS, com `if`/`elif` sobre as faixas, e usa o teto de 8475.55 para salários maiores.
2. `base_calculo(bruto)` **chama** `previdencia` e devolve a base.
3. `imposto(bruto)` **chama** `base_calculo`, aplica a tabela e a redução, e devolve o imposto final.
4. `liquido(bruto)` chama as outras funções e devolve o salário líquido.
5. `main()` lê o salário bruto com `input()`, chama as funções e mostra as linhas. É chamada uma vez, no fim.
6. Pelo menos duas funções usam o mesmo nome de variável local (por exemplo, `inss`), com um comentário que explica por que elas não se atrapalham.
7. Um comentário desenha a pilha de chamadas no momento em que `previdencia` roda dentro de `base_calculo`, dentro de `imposto`, dentro de `liquido`.
8. Cada função tem um comentário que diz o que ela devolve.

## Antes de enviar

- O programa roda sem erro com os quatro exemplos.
- A saída é igual ao exemplo, linha por linha.
- Teste os limites: 1621.00, 5000.00, 7350.00, 8475.55 e um salário acima do teto, como 20000.
- Nenhuma função de cálculo usa `print` nem `input`.
- Nada que ainda não foi ensinado foi usado (nada de `min`, `max` nem `round`).
