# Conta da padaria

Escreva um programa que guarde o preço de um pão (3.5) e a quantidade comprada (4), e mostre o total da compra.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ser uma única linha, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Total: 14.0
```

Repare que o total tem **um ponto decimal**. Pense no tipo de `3.5 * 4`.

## Começo

Guarde o preço e a quantidade em variáveis e mostre o total.

# Média de duas notas

Escreva um programa que guarde as notas 7 e 9 em duas variáveis e mostre a média entre elas.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ser uma única linha, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Média: 8.0
```

A média é a soma dividida por 2. **Cuidado com a ordem das contas**: a soma tem de ser feita primeiro.

## Começo

Guarde as duas notas em variáveis e mostre a média.

# Minutos em horas

Escreva um programa que guarde uma quantidade de minutos (135) e mostre quantas horas inteiras e quantos minutos sobram.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ser uma única linha, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
2 horas e 15 minutos
```

Use `//` para as horas e `%` para os minutos que sobram.

## Começo

Guarde os minutos e mostre as horas inteiras e os minutos que sobram.

# Conserte a conta

Este programa deveria mostrar o resultado de (100 − 20) dividido por 4, mas a ordem das contas está errada. Conserte o código.

```python
print(100 - 20 / 4)
```

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ser uma única linha.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
20.0
```

Antes de consertar, **escreva em um comentário** qual resultado o código errado mostra e por quê.

## Começo

```python
print(100 - 20 / 4)
```

## Verificações

- tem comentário

# Mini-projeto: Divisão da pizza

Escreva um programa que divida as fatias de uma pizza entre algumas pessoas. Ele mostra quanto cada pessoa recebe em decimal, quantas fatias inteiras cada uma recebe e quantas fatias sobram. No fim, uma conferência prova que as contas estão certas.

## Entrada

Este programa não lê nada do teclado. A pizza tem 7 fatias e há 3 pessoas.

## Saída

A saída deve ter seis linhas, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Fatias: 7
Pessoas: 3
Cada pessoa (decimal): 2.3333333333333335
Cada pessoa (inteira): 2
Fatias que sobram: 1
Conferência: 7
```

## Requisitos

1. O número de fatias e o de pessoas ficam em duas variáveis.
2. A parte decimal usa `/`, a parte inteira usa `//` e as fatias que sobram usam `%`. Cada resultado fica guardado em uma variável.
3. A conferência é calculada com as variáveis: pessoas vezes as fatias inteiras, mais as fatias que sobram. O resultado tem de ser igual ao número de fatias.
4. Os números 7 e 3 aparecem escritos uma só vez no código.
5. O programa funciona se você trocar o número de fatias e o de pessoas, sem mexer em mais nada.
6. O código tem comentários que explicam cada uma das três contas.

## Antes de enviar

- O programa roda sem erro.
- A saída é igual ao exemplo, linha por linha.
- Se você trocar as fatias por 10 e as pessoas por 4, a conferência continua igual ao número de fatias.
- Os três operadores `/`, `//` e `%` aparecem cada um em uma conta diferente.
- Nenhum número da conta aparece repetido dentro dos `print`.
