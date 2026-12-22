# Quadro de coordenadas

Escreva um programa que mostre todas as combinações de `linha` de 1 a 2 e `coluna` de 1 a 3, uma por linha, no formato `linha coluna`. Use dois `for` com `range`.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem seis linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
1 1
1 2
1 3
2 1
2 2
2 3
```

## Começo

Use um for com range para as linhas e, dentro dele, outro for com range para as colunas.

## Verificações

- usa `for` exatamente 2 vezes
- usa `range()`

# Tabela de multiplicação

Escreva um programa que mostre a tabela de multiplicação de 1 a 4. Cada linha da tabela tem os resultados de um número, separados por espaço, com um espaço também depois do último.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem quatro linhas, cada uma com quatro números.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
1 2 3 4 
2 4 6 8 
3 6 9 12 
4 8 12 16 
```

Monte cada linha como texto com `str()`, e zere o texto no começo de cada linha.

## Começo

Use um for para as linhas e outro, dentro dele, para os números de cada linha.

## Verificações

- usa `for`

# Combinações de camisetas

Escreva um programa que tenha as listas `["azul", "preta"]` e `["P", "M", "G"]` e mostre todas as combinações de cor e tamanho, uma por linha. No fim, mostre quantas combinações foram mostradas.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem as combinações e uma linha final com o total.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
azul P
azul M
azul G
preta P
preta M
preta G
Total: 6
```

## Começo

Passe pelas cores e, dentro, pelos tamanhos, mostrando cada combinação e contando quantas foram.

## Verificações

- usa `for`

# Escada

Escreva um programa que leia um número inteiro n (de 1 a 9) e mostre uma escada de n linhas. A linha de número k tem os números de 1 até k, separados por espaço, com um espaço depois do último. Use dois laços.

## Entrada

A entrada tem uma linha, com um número inteiro de 1 a 9.

## Saída

A saída tem n linhas.

## Exemplos

### Exemplo 1

**Entrada:** 3

**Saída:**

```text
1 
1 2 
1 2 3 
```

### Exemplo 2

**Entrada:** 1

**Saída:**

```text
1 
```

O laço interno depende do externo: `range(1, linha + 1)`.

## Começo

Leia n com input(), sem mensagem dentro dos parênteses, e monte cada linha da escada com dois laços.

## Testes

### Teste 1

**Entrada:** 5

**Saída:**

```text
1 
1 2 
1 2 3 
1 2 3 4 
1 2 3 4 5 
```

### Teste 2

**Entrada:** 2

**Saída:**

```text
1 
1 2 
```

## Verificações

- usa `for`

# Quantas vezes roda?

Sem rodar o programa, responda: quantas linhas o programa abaixo mostra? Depois, escreva-o e confira sua resposta.

```python
for i in range(4):
    for j in range(5):
        print(i, j)
```

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída do programa é a lista de pares. Mostre também, no fim, uma linha com a quantidade, calculada com um contador.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Total: 20
```

O exemplo mostra só a última linha. Antes dela, o programa mostra os 20 pares, de `0 0` a `3 4`.

# Mini-projeto: Campeonato

Escreva um programa que monte a tabela de jogos de um campeonato, em que cada time joga contra cada outro uma vez. O código tem a lista `["Azul", "Verde", "Rosa", "Preto"]`. Com dois laços, o programa mostra todos os jogos entre dois times diferentes, cada par uma vez, numerados. No fim, mostra o número de jogos e compara com a fórmula `n * (n - 1) / 2`. Depois, repete a conta com o laço interno começando em 0 (sem mostrar os jogos), para ver a diferença.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem os jogos numerados, o total, a fórmula e o total da versão com o laço interno a partir de 0.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Jogo 1 - Azul x Verde
Jogo 2 - Azul x Rosa
Jogo 3 - Azul x Preto
Jogo 4 - Verde x Rosa
Jogo 5 - Verde x Preto
Jogo 6 - Rosa x Preto
Total: 6 jogos
Fórmula: 6.0
Com o laço interno a partir de 0: 16 jogos
```

## Requisitos

1. A lista de times fica no começo do programa, uma única vez.
2. O laço externo usa `range(len(...))` e o interno usa `range(i + 1, len(...))`.
3. Um contador numera os jogos, e o total vem do contador.
4. A fórmula usa `len()`, e não um número digitado.
5. A segunda contagem usa o laço interno a partir de 0 e só conta, sem mostrar os jogos.
6. O programa funciona se um time for acrescentado à lista, sem mudar o resto do código.
7. O código tem comentários que explicam cada laço.

## Antes de enviar

- O programa roda sem erro.
- A saída é igual ao exemplo, linha por linha.
- Nenhum time joga contra si mesmo, e nenhum par aparece duas vezes.
- O total e a fórmula são iguais; a segunda contagem é maior.
- Nada que ainda não foi ensinado foi usado (nada de listas de listas).

# Projeto guiado: Caixa eletrônico, parte 5

Continue o arquivo `caixa.py` da parte 4. Agora o caixa **lembra** os movimentos em uma lista, e a opção 3 mostra um extrato completo: cada movimento, quantos foram, o maior depósito, o maior saque e o saldo.

## Entrada

A entrada tem o PIN e, depois, as opções do menu com os valores de cada operação.

## Saída

A saída tem tudo da parte 4. A opção 3 passa a mostrar o extrato descrito nos exemplos.

## Exemplos

### Exemplo 1

**Entrada:**

```text
1234
1
50
2
30
1
20
3
4
```

**Saída:**

```text
PIN: 1234
==============================
CAIXA ELETRÔNICO
==============================
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 1
Quanto deseja depositar? 50
Depósito feito. Novo saldo: 150.0
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 2
Quanto deseja sacar? 30
Saque feito. Novo saldo: 120.0
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 1
Quanto deseja depositar? 20
Depósito feito. Novo saldo: 140.0
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 3
EXTRATO
Depósito: 50.0
Saque: 30.0
Depósito: 20.0
Movimentos: 3
Maior depósito: 50.0
Maior saque: 30.0
Saldo atual: 140.0
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 4
Até logo!
```

### Exemplo 2

**Entrada:**

```text
1234
3
4
```

**Saída:**

```text
PIN: 1234
==============================
CAIXA ELETRÔNICO
==============================
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 3
EXTRATO
Nenhum movimento.
Saldo atual: 100.0
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 4
Até logo!
```

## Requisitos

1. Os movimentos ficam em uma lista chamada `movimentos`, criada vazia antes do laço do menu. Cada depósito feito entra com o valor, e cada saque feito entra com o valor **negativo**, e o sinal separa depósito de saque. Operações recusadas não entram.
2. O extrato (opção 3) mostra "EXTRATO", percorre a lista com `for` e mostra o saque sem o sinal; a contagem vem de `len()`, e o "Saldo atual:" aparece em qualquer caso.
3. O maior depósito e o maior saque são achados com o padrão do maior, sem `max()`.
4. Sem movimentos, o extrato mostra "Nenhum movimento." e o saldo, sem erro.
5. Operações recusadas não aparecem no extrato.
6. Os comentários continuam, e os blocos novos também têm comentários.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- O extrato com a lista vazia não mostra "Maior depósito" nem dá erro.
- Um saque aparece no extrato sem o sinal de menos.
- A saída é igual aos exemplos, linha por linha.
- Nada que ainda não foi ensinado foi usado (nada de `sum`, `max` nem f-strings).
