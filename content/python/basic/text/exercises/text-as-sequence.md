# Primeira e última letra

Escreva um programa que leia uma palavra e mostre a primeira e a última letra, uma por linha.

## Entrada

A entrada tem uma linha, com uma palavra de pelo menos uma letra.

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:** Python

**Saída:**

```text
P
n
```

### Exemplo 2

**Entrada:** a

**Saída:**

```text
a
a
```

## Começo

Leia a palavra com input(), sem mensagem dentro dos parênteses, e mostre a primeira e a última letra.

## Testes

### Teste 1

**Entrada:** Ação

**Saída:**

```text
A
o
```

### Teste 2

**Entrada:** ab

**Saída:**

```text
a
b
```

# Soletrando

Escreva um programa que leia uma palavra e mostre cada letra em uma linha, seguida do número da posição (a partir de 1). Use `for` e `range(len(...))`.

## Entrada

A entrada tem uma linha, com uma palavra.

## Saída

A saída tem uma linha para cada letra, no formato `posição letra`.

## Exemplos

### Exemplo 1

**Entrada:** casa

**Saída:**

```text
1 c
2 a
3 s
4 a
```

## Começo

Leia a palavra com input(), sem mensagem dentro dos parênteses, e mostre cada letra com sua posição, usando for e range(len(...)).

## Testes

### Teste 1

**Entrada:** a

**Saída:**

```text
1 a
```

### Teste 2

**Entrada:** Olá

**Saída:**

```text
1 O
2 l
3 á
```

## Verificações

- usa `for`
- usa `range()`
- usa `len()`

# Início e fim

Escreva um programa que leia um texto com pelo menos 4 caracteres e mostre os dois primeiros e os dois últimos caracteres, cada grupo em uma linha. Use fatias.

## Entrada

A entrada tem uma linha, com um texto de pelo menos 4 caracteres.

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:** programa

**Saída:**

```text
pr
ma
```

### Exemplo 2

**Entrada:** ab cd

**Saída:**

```text
ab
cd
```

No segundo exemplo, o texto tem um espaço. Os caracteres são `ab cd`, e os dois últimos são `cd`.

## Começo

Leia o texto com input(), sem mensagem dentro dos parênteses, e mostre o começo e o fim com fatias.

## Testes

### Teste 1

**Entrada:** abcd

**Saída:**

```text
ab
cd
```

### Teste 2

**Entrada:** 1234567

**Saída:**

```text
12
67
```

## Verificações

- usa `fatia`

# Tem espaço?

Escreva um programa que leia um texto e mostre "Tem espaço" se houver algum espaço dentro dele (depois de tirar os espaços do começo e do fim), ou "Sem espaço" se não houver. Use `strip()` e `in`.

## Entrada

A entrada tem uma linha, com um texto.

## Saída

A saída é uma linha: `Tem espaço` ou `Sem espaço`.

## Exemplos

### Exemplo 1

**Entrada:** bom dia

**Saída:**

```text
Tem espaço
```

### Exemplo 2

**Entrada:**

```text
  bomdia  
```

**Saída:**

```text
Sem espaço
```

No segundo exemplo, os espaços ficam só nas pontas, e o `strip()` os tira.

## Começo

Leia o texto com input(), sem mensagem dentro dos parênteses, tire os espaços das pontas com strip() e procure um espaço com in.

## Testes

### Teste 1

**Entrada:**

```text
 a b 
```

**Saída:**

```text
Tem espaço
```

### Teste 2

**Entrada:** x

**Saída:**

```text
Sem espaço
```

## Verificações

- usa `.strip()`
- usa `in`

# Cabeçalho

Escreva um programa que leia um título e mostre três linhas: uma linha de `=` com o mesmo número de caracteres do título, o título em maiúsculas e outra linha de `=`.

## Entrada

A entrada tem uma linha, com um título.

## Saída

A saída tem três linhas.

## Exemplos

### Exemplo 1

**Entrada:** Relatório

**Saída:**

```text
=========
RELATÓRIO
=========
```

### Exemplo 2

**Entrada:** Oi

**Saída:**

```text
==
OI
==
```

## Começo

Leia o título com input(), sem mensagem dentro dos parênteses, e mostre o cabeçalho.

## Testes

### Teste 1

**Entrada:** a

**Saída:**

```text
=
A
=
```

### Teste 2

**Entrada:** Bom dia

**Saída:**

```text
=======
BOM DIA
=======
```

# Mini-projeto: Formatador de CPF

Escreva um programa que formate um CPF. A pessoa digita 11 dígitos, como texto (use números de teste, nunca um CPF real). O programa tira os espaços das pontas, confere se há exatamente 11 caracteres e, se houver, mostra o primeiro e o último dígito, o CPF com pontos e traço, e uma versão escondida, que mostra só os dois últimos dígitos.

## Entrada

A entrada tem uma linha, com o CPF. Os programas deste exercício leem com `input()` sem mensagem. O CPF é mantido como texto e nunca é convertido em número.

## Saída

A saída tem quatro linhas para um CPF de 11 caracteres. Para um tamanho diferente, a saída tem uma linha de erro e uma linha com a quantidade de caracteres.

## Exemplos

### Exemplo 1

**Entrada:** 12345678909

**Saída:**

```text
Primeiro dígito: 1
Último dígito: 9
CPF: 123.456.789-09
Escondido: ***.***.***-09
```

### Exemplo 2

**Entrada:**

```text
  98765432100  
```

**Saída:**

```text
Primeiro dígito: 9
Último dígito: 0
CPF: 987.654.321-00
Escondido: ***.***.***-00
```

### Exemplo 3

**Entrada:** 123

**Saída:**

```text
CPF deve ter 11 dígitos.
Você digitou 3 caracteres.
```

## Requisitos

1. O CPF é lido com `input()`, passa por `strip()` e continua sendo texto.
2. O tamanho é conferido com `len()`, e um tamanho diferente de 11 mostra a mensagem de erro, sem formatar nada.
3. O primeiro e o último dígito vêm dos índices `0` e `-1`.
4. O CPF formatado é montado com fatias e `+`.
5. A versão escondida usa uma fatia do final do CPF.
6. Os comentários explicam cada parte, inclusive por que o CPF não vira número.

## Antes de enviar

- O programa roda sem erro com os três exemplos.
- A saída é igual ao exemplo, linha por linha.
- Os espaços das pontas não contam no tamanho.
- Com 10 ou 12 caracteres, o programa recusa o CPF.
- Nada que ainda não foi ensinado foi usado (nada de f-strings).
