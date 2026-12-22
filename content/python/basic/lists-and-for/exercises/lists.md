# Três nomes ao contrário

Escreva um programa que leia três nomes, um por linha, guarde-os em uma lista e mostre os nomes na ordem inversa, um por linha. Use os índices 2, 1 e 0.

## Entrada

A entrada tem três linhas, cada uma com um nome.

## Saída

A saída tem três linhas, com os nomes do último para o primeiro.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Ana
Bia
Caio
```

**Saída:**

```text
Caio
Bia
Ana
```

### Exemplo 2

**Entrada:**

```text
Zé
Zé
Lia
```

**Saída:**

```text
Lia
Zé
Zé
```

## Começo

Leia os três nomes com input(), sem mensagem dentro dos parênteses, guarde-os em uma lista e mostre do último para o primeiro.

## Testes

### Teste 1

**Entrada:**

```text
Maria Clara
João
Ana
```

**Saída:**

```text
Ana
João
Maria Clara
```

# Trocando o primeiro e o último

Escreva um programa que comece com a lista `[10, 20, 30, 40]`, troque o primeiro item com o último usando índices e mostre a lista. Use uma variável temporária para a troca, como na aula de variáveis.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída é a lista, em uma linha.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
[40, 20, 30, 10]
```

Use `-1` para o último item, assim a troca continua certa se a lista mudar de tamanho.

## Começo

Troque o primeiro e o último item da lista usando uma variável temporária, e mostre a lista.

# Montando uma lista

Escreva um programa que comece com uma lista vazia, leia três números inteiros, um por linha, e acrescente cada um à lista com `append()`. No fim, mostre a lista e o número de itens.

## Entrada

A entrada tem três linhas, cada uma com um número inteiro.

## Saída

A saída tem duas linhas: a lista e o número de itens.

## Exemplos

### Exemplo 1

**Entrada:**

```text
5
-2
9
```

**Saída:**

```text
[5, -2, 9]
3
```

Converta com `int()` antes de acrescentar, para a lista guardar números e não textos.

## Começo

Comece com uma lista vazia, leia os três números com input(), sem mensagem dentro dos parênteses, e acrescente cada um com append().

## Testes

### Teste 1

**Entrada:**

```text
0
0
0
```

**Saída:**

```text
[0, 0, 0]
3
```

### Teste 2

**Entrada:**

```text
100
-100
7
```

**Saída:**

```text
[100, -100, 7]
3
```

## Verificações

- usa `.append()`

# O último da lista

Escreva um programa que tenha a lista `["maçã", "pera", "uva"]` e mostre quantos itens ela tem e qual é o último, sem usar o índice `-1`. Use `len()` para calcular o índice.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Itens: 3
Último: uva
```

O último índice é `len(lista) - 1`. Se usar `len(lista)`, o Python mostra um `IndexError`.

## Começo

Mostre o número de itens e o último item, calculando o índice com len().

## Verificações

- usa `len()`

# Qual é o erro?

O programa abaixo deveria mostrar o último item da lista, mas dá erro. Explique o erro e corrija o programa.

```python
cores = ["azul", "verde", "rosa"]
print(cores[3])
```

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída do programa corrigido deve ser o último item da lista.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
rosa
```

Escreva também, em um comentário, qual é o nome do erro e por que ele acontece.

## Começo

```python
cores = ["azul", "verde", "rosa"]
print(cores[3])
```

## Verificações

- tem comentário

# Mini-projeto: Fila de atendimento

Escreva um programa que acompanhe uma fila de atendimento. O código já começa com a fila `["Ana", "Bia", "Caio", "Davi"]`. O programa mostra quem é o primeiro e quem é o último, quantas pessoas esperam, lê o nome de uma pessoa nova, coloca-a no fim da fila e mostra a fila de novo. Depois, a segunda pessoa da fila desiste, e o nome dela é trocado por "vago".

## Entrada

A entrada tem uma linha, com o nome da pessoa nova. Os programas deste exercício leem com `input()`, com a mensagem `Nome do novo cliente: `.

## Saída

A saída tem as linhas descritas nos requisitos, na ordem dos exemplos.

## Exemplos

### Exemplo 1

**Entrada:** Eva

**Saída:**

```text
Primeiro: Ana
Último: Davi
Esperando: 4
Nome do novo cliente: Eva
Fila: ['Ana', 'Bia', 'Caio', 'Davi', 'Eva']
Esperando: 5
Eva está na posição 5
Fila: ['Ana', 'vago', 'Caio', 'Davi', 'Eva']
```

### Exemplo 2

**Entrada:** Léo

**Saída:**

```text
Primeiro: Ana
Último: Davi
Esperando: 4
Nome do novo cliente: Léo
Fila: ['Ana', 'Bia', 'Caio', 'Davi', 'Léo']
Esperando: 5
Léo está na posição 5
Fila: ['Ana', 'vago', 'Caio', 'Davi', 'Léo']
```

## Requisitos

1. A fila começa com os quatro nomes do enunciado, em uma lista.
2. O primeiro e o último são mostrados com os índices `0` e `-1`.
3. O tamanho da fila vem de `len()`, e não é digitado à mão.
4. O nome novo é lido com `input()` e colocado no fim com `append()`.
5. A posição da pessoa nova vem de `len()`, e a frase usa essa posição.
6. A desistência troca o item de índice 1 por "vago", sem criar uma lista nova.
7. Nenhum laço é usado: eles ainda não foram ensinados.
8. O código tem comentários que explicam cada parte.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- A saída é igual ao exemplo, linha por linha.
- Os tamanhos 4 e 5 vêm de `len()`.
- O índice usado na desistência é 1, a segunda pessoa.
- Nada que ainda não foi ensinado foi usado (nada de `for` nem de `while`).
