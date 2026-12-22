# Que tipo é esse?

Escreva um programa que mostre, em três linhas, um número inteiro, um número com vírgula e um texto, cada um seguido do seu tipo. Use os valores 7, 7.5 e "7".

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter três linhas: o valor, um espaço e o tipo, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
7 <class 'int'>
7.5 <class 'float'>
7 <class 'str'>
```

Repare que as linhas 1 e 3 **mostram o mesmo valor**, e só o tipo diferencia as duas.

## Começo

Mostre cada valor seguido do seu tipo, um por linha.

## Verificações

- usa `type()`

# O mesmo número, dois tipos

Escreva um programa que guarde o número 10 em uma variável chamada `quantidade_numero` e o texto "10" em uma variável chamada `quantidade_texto`. Mostre o tipo de cada uma.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter duas linhas, com o nome da variável e o tipo, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
quantidade_numero <class 'int'>
quantidade_texto <class 'str'>
```

Os nomes que aparecem na saída são **texto**. Os valores que aparecem no código são **valores guardados** nas variáveis.

## Começo

Guarde o número e o texto nas duas variáveis e mostre o tipo de cada uma.

## Verificações

- usa `type()`

# Conserte o TypeError

Este programa dá um `TypeError`. Leia a mensagem e conserte o código, sem mudar o que aparece na saída.

```python
print("Total: " + 15)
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
Total: 15
```

Há mais de um jeito de consertar. **Escolha um e explique em um comentário** por que o erro acontecia.

## Começo

```python
print("Total: " + 15)
```

## Verificações

- tem comentário

# Soma de números e de textos

Escreva um programa que mostre o resultado de somar os números 4 e 6, e depois o resultado de somar os textos "4" e "6".

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter duas linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
10
46
```

Escreva um comentário dizendo por que as duas somas dão resultados diferentes.

## Começo

Mostre a soma dos números e a soma dos textos, e explique a diferença em um comentário.

## Verificações

- tem comentário

# Mini-projeto: Ficha de tipos

Escreva um programa que guarde uma idade, uma altura, um nome e a mesma idade escrita como texto, em quatro variáveis. Depois mostre cada valor ao lado do seu tipo.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter quatro linhas: o valor e o tipo, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
20 <class 'int'>
1.75 <class 'float'>
Ana <class 'str'>
20 <class 'str'>
```

## Requisitos

1. A idade é guardada como `int`, a altura como `float`, o nome como `str` e a idade em texto como `str`, em quatro variáveis.
2. Cada variável tem um nome que diz o que ela guarda.
3. Cada linha mostra o valor e o seu tipo no mesmo `print`, usando `type()`.
4. A idade em texto é escrita entre aspas, e a idade como número não.
5. A altura usa ponto, e não vírgula, como separador decimal.
6. O código tem pelo menos um comentário com `#` explicando por que as duas linhas de idade têm o mesmo valor e tipos diferentes.

## Antes de enviar

- O programa roda sem erro.
- A saída é igual ao exemplo, linha por linha.
- Nenhum valor aparece escrito dentro de um `print`: os `print` usam as variáveis.
- As aspas estão só onde o valor é um texto.
- Nada que ainda não foi ensinado foi usado (nada de `input` nem de conversões).
