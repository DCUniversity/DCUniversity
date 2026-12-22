# Passageiro

Escreva um programa que guarde o nome de um passageiro e o destino da viagem em duas variáveis, e mostre uma linha para cada um.

## Entrada

Este programa não lê nada do teclado. Os dois valores ficam guardados no próprio código.

## Saída

A saída deve ter duas linhas, como no exemplo. Cada linha começa com o nome do campo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Passageiro: Ana
Destino: Recife
```

Use um nome de variável que diga o que ela guarda. **Os valores devem aparecer só na linha em que são guardados**, e não nos `print`.

## Começo

Guarde o nome e o destino em duas variáveis e mostre uma linha para cada um.

# Placar atualizado

Escreva um programa que guarde uma pontuação inicial em uma variável, mostre o valor, adicione 5 pontos à mesma variável e mostre o valor de novo.

## Entrada

Este programa não lê nada do teclado. A pontuação inicial é 10.

## Saída

A saída deve ter duas linhas: a pontuação antes e depois de ganhar os pontos.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
10
15
```

A mesma variável deve ser usada nos dois `print`. **Não crie uma segunda variável para guardar o 15.**

## Começo

Guarde a pontuação, mostre, some 5 pontos à mesma variável e mostre de novo.

# Troca de lugares

Escreva um programa que guarde o número 3 em `a` e o número 8 em `b`, e depois troque os valores das duas variáveis, usando uma terceira variável temporária. Mostre os valores antes e depois da troca.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter duas linhas, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Antes: 3 8
Depois: 8 3
```

Não escreva os números 8 e 3 de novo depois da troca: a troca tem de ser feita **só com as variáveis**.

## Começo

Guarde 3 em a e 8 em b, mostre, troque os valores usando uma variável temporária e mostre de novo.

# Corrigindo os nomes

Este programa tem um erro de nome e dois nomes ruins de variável. Conserte o erro e troque os dois nomes ruins por nomes que digam o que as variáveis guardam.

```python
x = "Maria"
y = 21
print("Nome:", z)
print("Idade:", y)
```

## Entrada

Este programa não lê nada do teclado.

## Saída

Depois de consertado, a saída deve ter duas linhas.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Nome: Maria
Idade: 21
```

## Começo

```python
x = "Maria"
y = 21
print("Nome:", z)
print("Idade:", y)
```

# Mini-projeto: Cartão com dados que mudam

Escreva um programa que guarde o nome, a cidade e o telefone de uma pessoa em variáveis e mostre um cartão com esses dados. Depois a pessoa se muda: o programa troca a cidade, na mesma variável, e mostra o cartão de novo.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída deve ter o cartão duas vezes, com a cidade diferente na segunda vez, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
=== CARTÃO ===
Nome: Ana Souza
Cidade: Recife
Telefone: 11 90000-0000
=== CARTÃO ===
Nome: Ana Souza
Cidade: Olinda
Telefone: 11 90000-0000
```

## Requisitos

1. O nome, a cidade e o telefone ficam guardados em três variáveis, cada uma com um nome que diz o que ela guarda.
2. Os dados aparecem escritos uma só vez no código, na linha em que são guardados. Os `print` usam as variáveis.
3. O cartão é mostrado com `print`, usando vírgulas para juntar o texto fixo e a variável.
4. A cidade é trocada por uma nova atribuição, na mesma variável, entre os dois cartões.
5. O código tem pelo menos um comentário com `#` explicando uma parte.
6. O telefone é um dado inventado, nunca um número real.

## Antes de enviar

- O programa roda sem erro.
- A saída é igual ao exemplo, linha por linha.
- Os nomes das variáveis dizem o que elas guardam.
- A cidade é trocada na mesma variável, sem criar uma variável nova.
- Nenhum dado da pessoa aparece escrito dentro de um `print`.
