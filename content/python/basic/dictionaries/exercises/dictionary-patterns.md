# Contando palavras

Escreva um programa com a lista `["sol", "lua", "sol", "mar", "sol", "lua"]`. Conte quantas vezes cada palavra aparece, com um dicionário, e mostre uma linha por palavra, com a palavra e a contagem. Use o padrão `get(chave, 0) + 1`.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem uma linha por palavra diferente, na ordem em que cada uma apareceu pela primeira vez.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
sol 3
lua 2
mar 1
```

## Começo

Conte as palavras em um dicionário com get(chave, 0) + 1 e mostre cada palavra com sua contagem.

## Verificações

- usa `for`
- usa `.get()`

# Letras de uma palavra

Escreva um programa que leia uma palavra e conte quantas vezes cada letra aparece nela. Mostre o dicionário de contagem.

## Entrada

A entrada tem uma linha, com a palavra. Leia com `input()`, com a mensagem `Palavra: `.

## Saída

A saída tem uma linha, com o dicionário.

## Exemplos

### Exemplo 1

**Entrada:** banana

**Saída:**

```text
Palavra: banana
{'b': 1, 'a': 3, 'n': 2}
```

### Exemplo 2

**Entrada:** aa

**Saída:**

```text
Palavra: aa
{'a': 2}
```

## Começo

Leia a palavra com input("Palavra: "), conte cada letra em um dicionário e mostre o dicionário.

## Testes

### Teste 1

**Entrada:** a

**Saída:**

```text
Palavra: a
{'a': 1}
```

### Teste 2

**Entrada:** arara

**Saída:**

```text
Palavra: arara
{'a': 3, 'r': 2}
```

# Gastos por tipo

Escreva um programa com duas listas que andam juntas: `tipos = ["comida", "transporte", "comida", "lazer", "transporte", "comida"]` e `valores = [30.0, 12.5, 18.0, 40.0, 12.5, 22.0]`. Some os valores por tipo, em um dicionário, e mostre uma linha por tipo com o total.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem uma linha por tipo, na ordem em que cada tipo apareceu pela primeira vez.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
comida 70.0
transporte 25.0
lazer 40.0
```

## Começo

Passe pelas duas listas com for, some os valores por tipo em um dicionário e mostre cada tipo com seu total.

## Verificações

- usa `for`

# Nome do mês

Escreva um programa com uma tabela de consulta: um dicionário que leva o número de 1 a 12 ao nome do mês (`1` é `"janeiro"`, até `12` ser `"dezembro"`). O programa lê um número e mostra o nome do mês, ou "mês inválido" se o número não estiver na tabela. Use `get()`, sem `if`.

## Entrada

A entrada tem uma linha, com um número inteiro. Leia com `input()`, com a mensagem `Mês: `, e converta com `int()`.

## Saída

A saída tem uma linha, com o nome do mês ou "mês inválido".

## Exemplos

### Exemplo 1

**Entrada:** 3

**Saída:**

```text
Mês: 3
março
```

### Exemplo 2

**Entrada:** 13

**Saída:**

```text
Mês: 13
mês inválido
```

## Começo

Monte a tabela dos meses, leia o número com input("Mês: ") e int(), e mostre o nome com get(), sem if.

## Testes

### Teste 1

**Entrada:** 1

**Saída:**

```text
Mês: 1
janeiro
```

### Teste 2

**Entrada:** 12

**Saída:**

```text
Mês: 12
dezembro
```

### Teste 3

**Entrada:** 0

**Saída:**

```text
Mês: 0
mês inválido
```

## Verificações

- usa `.get()`
- não usa `if`

# Mini-projeto: Apuração de votos

Escreva um programa que apure uma eleição de representante de turma. O código já começa com a lista de votos `["Ana", "Bia", "Ana", "Caio", "Bia", "Ana", "Dan", "Ana", "Bia", "Caio"]`. O programa conta os votos de cada candidato com um dicionário e os mostra. Depois lê um voto a mais, soma-o à contagem e mostra o total de votos e o vencedor. Se dois ou mais candidatos tiverem o maior número de votos, mostra que houve empate.

## Entrada

A entrada tem uma linha, com o nome do candidato do voto a mais. Pode ser um candidato que já recebeu votos ou um novo.

## Saída

A saída tem as linhas descritas nos requisitos, na ordem dos exemplos.

## Exemplos

### Exemplo 1

**Entrada:** Dan

**Saída:**

```text
Apuração:
Ana 4
Bia 3
Caio 2
Dan 1
Voto extra: Dan
Votos de Dan agora: 2
Total de votos: 11
Vencedor: Ana - 4 votos
```

### Exemplo 2

**Entrada:** Bia

**Saída:**

```text
Apuração:
Ana 4
Bia 3
Caio 2
Dan 1
Voto extra: Bia
Votos de Bia agora: 4
Total de votos: 11
Empate entre os mais votados.
```

### Exemplo 3

**Entrada:** Eva

**Saída:**

```text
Apuração:
Ana 4
Bia 3
Caio 2
Dan 1
Voto extra: Eva
Votos de Eva agora: 1
Total de votos: 11
Vencedor: Ana - 4 votos
```

## Requisitos

1. Os votos começam em uma lista com os dez nomes do enunciado.
2. A contagem é feita em um dicionário vazio, com `contagem[voto] = contagem.get(voto, 0) + 1`.
3. A apuração é mostrada com um `for` sobre `items()`, na ordem em que cada candidato apareceu pela primeira vez.
4. O voto extra é lido com `input()` e entra na **mesma** contagem, com o mesmo padrão; um candidato novo ganha o primeiro voto.
5. O total de votos é um acumulador sobre os valores do dicionário, e não um número escrito à mão.
6. O vencedor é achado com o padrão do maior, guardando o nome e a contagem.
7. Um segundo laço conta quantos candidatos têm o maior número de votos; com mais de um, o programa mostra "Empate entre os mais votados." em vez do vencedor.
8. O código tem comentários que explicam cada parte.

## Antes de enviar

- O programa roda sem erro com os três exemplos.
- A saída é igual aos exemplos, linha por linha.
- Um voto para um candidato novo não dá `KeyError`.
- O total muda quando o voto extra é somado (11, e não 10).
- Nada que ainda não foi ensinado foi usado (nada de listas de dicionários nem de `max()`).

# Projeto guiado: Caixa eletrônico, parte 6

Continue o arquivo `caixa.py` da parte 5. Agora o caixa atende **várias contas**: um dicionário `contas` liga cada PIN ao saldo da conta. No começo há duas contas: o PIN `"1234"`, com saldo 100.0 (como antes), e o PIN `"4321"`, com saldo 250.0. O PIN digitado é procurado no dicionário, e o saldo da conta que entrou passa a ser lido e gravado nele.

## Entrada

A entrada tem as tentativas de PIN (os PINs certos são `1234` e `4321`, lidos como texto) e, depois, as opções do menu com os valores de cada operação.

## Saída

A saída é a da parte 5 para a conta do PIN `1234`. Com o PIN `4321`, é a mesma, mas com o saldo da outra conta.

## Exemplos

### Exemplo 1

**Entrada:**

```text
4321
2
50
1
20
3
4
```

**Saída:**

```text
PIN: 4321
==============================
CAIXA ELETRÔNICO
==============================
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 2
Quanto deseja sacar? 50
Saque feito. Novo saldo: 200.0
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 1
Quanto deseja depositar? 20
Depósito feito. Novo saldo: 220.0
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 3
EXTRATO
Saque: 50.0
Depósito: 20.0
Movimentos: 2
Maior depósito: 20.0
Maior saque: 50.0
Saldo atual: 220.0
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
9999
1234
3
4
```

**Saída:**

```text
PIN: 9999
PIN incorreto.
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

### Exemplo 3

**Entrada:**

```text
1111
2222
3333
```

**Saída:**

```text
PIN: 1111
PIN incorreto.
PIN: 2222
PIN incorreto.
PIN: 3333
PIN incorreto.
Cartão bloqueado.
```

## Requisitos

1. As contas ficam em um dicionário `contas`, com o PIN (texto) como chave e o saldo como valor. Ele tem as duas contas do enunciado.
2. Um PIN que é uma chave de `contas` dá acesso, e a verificação usa `in`. Qualquer outro PIN conta como tentativa errada, e as três tentativas bloqueiam o cartão, como na parte 4.
3. Depois de entrar, o programa guarda o PIN da conta em uma variável e lê e grava o saldo sempre em `contas[pin]`. Não existe mais uma variável `saldo` solta.
4. Depósitos, saques e o extrato continuam como na parte 5: o saque é recusado se passa do saldo, valores de zero ou menos são recusados, e a lista de movimentos continua.
5. Para o PIN `1234`, a saída é igual à da parte 5; para o PIN `4321`, o saldo inicial é 250.0.
6. Os comentários continuam, e os blocos novos também têm comentários.

## Antes de enviar

- O programa roda sem erro com os três exemplos.
- O PIN `4321` abre uma conta com saldo 250.0, e o `1234`, uma com saldo 100.0.
- Um PIN que não existe não dá `KeyError`: mostra "PIN incorreto." e conta como tentativa.
- Um saque na conta `4321` não altera o saldo da conta `1234`.
- A saída é igual aos exemplos, linha por linha.
- Nada que ainda não foi ensinado foi usado (nada de f-strings nem de funções).
