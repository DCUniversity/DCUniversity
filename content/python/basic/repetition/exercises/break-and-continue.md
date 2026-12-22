# Cumprimentar até "fim"

Escreva um programa que leia nomes, um por linha, e mostre "Olá, " e o nome para cada um, até que seja digitada a palavra "fim". O "fim" não recebe saudação. Use `while True` e `break`.

## Entrada

A entrada tem vários nomes, um por linha, terminando com `fim`. Os programas deste exercício leem com `input()` sem mensagem.

## Saída

A saída tem uma linha para cada nome, sem contar o `fim`.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Ana
Caio
fim
```

**Saída:**

```text
Olá, Ana
Olá, Caio
```

### Exemplo 2

**Entrada:**

```text
Bia
fim
```

**Saída:**

```text
Olá, Bia
```

## Começo

Leia os nomes com input() dentro de um while True e pare com break quando vier "fim".

## Testes

### Teste 1

**Entrada:**

```text
Zé
Maria Clara
fim
```

**Saída:**

```text
Olá, Zé
Olá, Maria Clara
```

## Verificações

- usa `while True`
- usa `break`

# Pulando o 3

Escreva um programa que mostre os números de 1 a 5, um por linha, mas pule o número 3. Use `continue`.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter quatro linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
1
2
4
5
```

Atualize o contador **antes** do `continue`. Se esquecer, o programa nunca termina.

## Começo

Mostre de 1 a 5 com um laço, pulando o 3 com continue.

## Verificações

- usa `continue`

# O primeiro múltiplo de 7

Escreva um programa que leia um número inteiro e mostre o primeiro número maior que ele que seja múltiplo de 7. Use `while True` e `break`.

## Entrada

A entrada tem uma linha, com um número inteiro.

## Saída

A saída deve ser uma única linha, só com o número.

## Exemplos

### Exemplo 1

**Entrada:** 20

**Saída:**

```text
21
```

### Exemplo 2

**Entrada:** 21

**Saída:**

```text
28
```

Atenção ao segundo exemplo: **maior** quer dizer "maior que", sem incluir o próprio número.

## Começo

Leia o número com input(), sem mensagem dentro dos parênteses, e procure o próximo múltiplo de 7 com while True e break.

## Testes

### Teste 1

**Entrada:** 6

**Saída:**

```text
7
```

### Teste 2

**Entrada:** 100

**Saída:**

```text
105
```

## Verificações

- usa `while True`
- usa `break`

# Nota válida

Escreva um programa que leia uma nota entre 0 e 10 (inclusive). Se a nota estiver fora dessa faixa, mostre "Nota inválida." e leia de novo. Quando a nota for válida, mostre "Nota: " e o valor.

## Entrada

A entrada tem várias notas, números que podem ter ponto decimal, até uma ser válida.

## Saída

A saída tem uma linha "Nota inválida." para cada nota inválida e termina com a linha da nota válida.

## Exemplos

### Exemplo 1

**Entrada:**

```text
11
-2
7.5
```

**Saída:**

```text
Nota inválida.
Nota inválida.
Nota: 7.5
```

### Exemplo 2

**Entrada:** 10

**Saída:**

```text
Nota: 10.0
```

Os limites 0 e 10 são **válidos**. Teste os dois.

## Começo

Leia a nota com input(), sem mensagem dentro dos parênteses, e leia de novo enquanto ela estiver fora da faixa.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
Nota: 0.0
```

### Teste 2

**Entrada:**

```text
10.5
-0.5
10
```

**Saída:**

```text
Nota inválida.
Nota inválida.
Nota: 10.0
```

# Três tentativas

Escreva um programa que peça a senha, que é "1234", e dê no máximo 3 tentativas. Se a pessoa acertar, mostre "Acesso liberado" e pare. Se errar as 3 vezes, mostre "Acesso bloqueado".

## Entrada

A entrada tem de 1 a 3 linhas, cada uma com uma tentativa de senha, como texto.

## Saída

A saída é uma única linha: `Acesso liberado` ou `Acesso bloqueado`.

## Exemplos

### Exemplo 1

**Entrada:**

```text
0000
1234
```

**Saída:**

```text
Acesso liberado
```

### Exemplo 2

**Entrada:**

```text
1
2
3
```

**Saída:**

```text
Acesso bloqueado
```

Use um **contador de tentativas** e `break` nos dois casos de saída.

## Começo

Leia cada tentativa com input(), sem mensagem dentro dos parênteses, conte as tentativas e pare com break.

## Testes

### Teste 1

**Entrada:** 1234

**Saída:**

```text
Acesso liberado
```

### Teste 2

**Entrada:**

```text
a
b
1234
```

**Saída:**

```text
Acesso liberado
```

## Verificações

- usa `break`

# Mini-projeto: Meta de poupança

Escreva um programa que calcule em quantos meses uma meta de poupança é alcançada. A pessoa informa um valor inicial, um depósito mensal, uma taxa de juros mensal (em porcentagem) e a meta. A cada mês, o novo saldo é o saldo anterior multiplicado por (1 + taxa / 100), mais o depósito.

## Entrada

A entrada tem quatro números, um por linha, nesta ordem: o valor inicial, o depósito mensal, a taxa mensal em porcentagem e a meta. Os programas deste exercício leem com `input()` sem mensagem.

O depósito e a taxa não podem ser negativos, e a meta tem de ser maior que zero. Se um valor não respeitar a regra, o programa mostra "Valor inválido." e lê o mesmo valor de novo.

## Saída

A saída tem uma linha "Valor inválido." para cada valor recusado e, no fim, uma frase com o resultado. Se a meta não for alcançada em 600 meses, o programa para e avisa.

## Exemplos

### Exemplo 1

**Entrada:**

```text
1000
200
0
1600
```

**Saída:**

```text
Meta alcançada em 3 meses.
Saldo final: 1600.0
```

### Exemplo 2

**Entrada:**

```text
1000
-50
200
0
0
1600
```

**Saída:**

```text
Valor inválido.
Valor inválido.
Meta alcançada em 3 meses.
Saldo final: 1600.0
```

### Exemplo 3

**Entrada:**

```text
500
0
0
1000
```

**Saída:**

```text
Meta não alcançada em 600 meses.
```

No terceiro exemplo o saldo nunca cresce, então o programa para no mês 600.

## Requisitos

1. O programa lê os quatro valores com `input()` e converte com `float()`.
2. O depósito, a taxa e a meta são validados com repetição: um valor inválido mostra "Valor inválido." e é lido de novo.
3. A repetição dos meses usa `while True` e `break`, com duas razões para sair: a meta alcançada ou o limite de 600 meses.
4. O saldo de cada mês é calculado com a fórmula do enunciado.
5. O programa mostra a mensagem certa para cada caso: meta alcançada (com o número de meses e o saldo final) ou meta não alcançada em 600 meses.
6. O código tem comentários que explicam a fórmula e as duas razões para sair.

## Antes de enviar

- O programa roda sem erro com os três exemplos.
- A saída é igual ao exemplo, linha por linha.
- Um depósito negativo, uma taxa negativa e uma meta zero são recusados.
- O programa para no mês 600 quando a meta é inalcançável, sem travar.
- Nada que ainda não foi ensinado foi usado (nada de listas nem de `for`).

# Projeto guiado: Caixa eletrônico, parte 4

Continue o arquivo `caixa.py` da parte 3. Agora o caixa pede um PIN antes de tudo, com no máximo 3 tentativas, e o menu **se repete** até a pessoa escolher "Sair". Depósitos e saques de zero ou menos são recusados.

## Entrada

A entrada tem as tentativas de PIN (o PIN correto é `1234`, lido como texto) e, depois, as opções do menu com os valores de cada operação.

## Saída

A saída tem a pergunta do PIN, o cabeçalho uma vez e, a cada volta, o menu e o resultado da operação.

## Exemplos

### Exemplo 1

**Entrada:**

```text
1234
1
50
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
Escolha uma opção: 3
Saldo atual: 150.0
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

### Exemplo 3

**Entrada:**

```text
1234
1
0
2
-5
2
100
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
Quanto deseja depositar? 0
Valor inválido.
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 2
Quanto deseja sacar? -5
Valor inválido.
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 2
Quanto deseja sacar? 100
Saque feito. Novo saldo: 0.0
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 4
Até logo!
```

## Requisitos

1. O PIN é pedido antes de tudo, com a mensagem `PIN: `, e tem no máximo 3 tentativas, controladas por um contador. O cabeçalho aparece **uma vez**, depois do PIN certo.
2. Com 3 erros, o programa mostra "Cartão bloqueado." e termina, sem mostrar o menu.
3. O menu é repetido em um `while True` e só termina na opção 4, que mostra "Até logo!". Qualquer outra opção inválida mostra "Opção inválida." e o laço continua.
4. O saldo continua valendo entre as voltas: ele só é criado uma vez, antes do laço.
5. Depósito ou saque menor ou igual a zero mostra "Valor inválido." e não altera o saldo.
6. O saque continua recusado quando o valor é maior que o saldo.
7. Os comentários continuam, e os blocos novos também têm comentários.

## Antes de enviar

- O programa roda sem erro com os três exemplos.
- O PIN correto na última tentativa ainda dá acesso.
- O saldo não volta a 100 a cada volta do menu.
- A saída é igual aos exemplos, linha por linha.
- Nada que ainda não foi ensinado foi usado (nada de listas nem de `for`).
