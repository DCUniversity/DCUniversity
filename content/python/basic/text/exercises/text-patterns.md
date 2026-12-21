# Contando uma letra

Escreva um programa que leia um texto e uma letra e mostre quantas vezes a letra aparece no texto, sem diferenciar maiúsculas de minúsculas.

## Entrada

A entrada tem duas linhas: o texto e uma letra.

## Saída

A saída é um número, em uma linha.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Banana
a
```

**Saída:**

```text
3
```

### Exemplo 2

**Entrada:**

```text
Arara
A
```

**Saída:**

```text
3
```

# Quantas vogais?

Escreva um programa que leia uma palavra e mostre quantas vogais (a, e, i, o, u) ela tem, sem diferenciar maiúsculas de minúsculas. Não é preciso tratar vogais com acento.

## Entrada

A entrada tem uma linha, com uma palavra.

## Saída

A saída é um número, em uma linha.

## Exemplos

### Exemplo 1

**Entrada:** Universidade

**Saída:**

```text
6
```

### Exemplo 2

**Entrada:** rhythm

**Saída:**

```text
0
```

# Texto ao contrário

Escreva um programa que leia um texto e o mostre ao contrário. Use um `for` e um texto novo.

## Entrada

A entrada tem uma linha, com um texto.

## Saída

A saída é o texto invertido.

## Exemplos

### Exemplo 1

**Entrada:** casa

**Saída:**

```text
asac
```

### Exemplo 2

**Entrada:** Ola, tudo bem?

**Saída:**

```text
?meb odut ,alO
```

# Palíndromo?

Escreva um programa que leia uma palavra e mostre "Sim" se ela é um palíndromo (igual ao inverso, sem diferenciar maiúsculas) ou "Não" se não é.

## Entrada

A entrada tem uma linha, com uma palavra, sem espaços.

## Saída

A saída é uma linha: `Sim` ou `Não`.

## Exemplos

### Exemplo 1

**Entrada:** Arara

**Saída:**

```text
Sim
```

### Exemplo 2

**Entrada:** Python

**Saída:**

```text
Não
```

### Exemplo 3

**Entrada:** a

**Saída:**

```text
Sim
```

Uma palavra de uma letra só é igual ao seu inverso.

# Sem espaços

Escreva um programa que leia uma frase e mostre a frase sem nenhum espaço, e também quantos espaços foram tirados.

## Entrada

A entrada tem uma linha, com uma frase.

## Saída

A saída tem duas linhas: a frase sem espaços e a quantidade tirada.

## Exemplos

### Exemplo 1

**Entrada:** um dois tres

**Saída:**

```text
umdoistres
2
```

### Exemplo 2

**Entrada:** pronto

**Saída:**

```text
pronto
0
```

# Mini-projeto: Verificador de senha

Escreva um programa que verifique uma senha. Ela deve ter pelo menos 8 caracteres, ao menos um dígito, ao menos uma letra maiúscula e nenhum espaço. O programa mostra uma linha para cada regra que falhou e, no fim, o veredito: "Senha forte" se nenhuma falhou, ou "Senha fraca" se alguma falhou. As regras são inventadas para este exercício.

## Entrada

A entrada tem uma linha, com a senha. Os programas deste exercício leem com `input()` sem mensagem. Não use `strip()`: os espaços fazem parte da senha.

## Saída

A saída tem uma linha para cada regra que falhou, na ordem: tamanho, dígito, maiúscula, espaço. A última linha é o veredito.

## Exemplos

### Exemplo 1

**Entrada:** Senha123

**Saída:**

```text
Senha forte
```

### Exemplo 2

**Entrada:** senha

**Saída:**

```text
Falhou: menos de 8 caracteres
Falhou: sem dígito
Falhou: sem letra maiúscula
Senha fraca
```

### Exemplo 3

**Entrada:** Abc 1234

**Saída:**

```text
Falhou: tem espaço
Senha fraca
```

### Exemplo 4

**Entrada:** SENHAFORTE

**Saída:**

```text
Falhou: sem dígito
Senha fraca
```

## Requisitos

1. O tamanho é conferido com `len()`, e exatamente 8 caracteres já passa.
2. Um `for` percorre a senha, com uma marca para dígito e uma para maiúscula, ambas criadas antes do laço.
3. Os dígitos são reconhecidos com `in "0123456789"`, e as maiúsculas com um texto de 26 letras escrito no código.
4. O espaço é detectado com `in`.
5. Cada regra que falha mostra a sua linha, e o veredito vem no fim.
6. Um contador de falhas decide entre "Senha forte" e "Senha fraca".
7. Os comentários explicam cada regra.

## Antes de enviar

- O programa roda sem erro com os quatro exemplos.
- A saída é igual ao exemplo, linha por linha.
- Uma senha de exatamente 8 caracteres, com dígito e maiúscula, é forte.
- Uma senha só com espaços mostra as falhas certas, sem erro.
- Nada que ainda não foi ensinado foi usado (nada de `isdigit`, `isupper` nem `split`).

# Projeto guiado: Caixa eletrônico, parte 6

Continue o arquivo `caixa.py` da parte 5. Agora o caixa pergunta o nome da pessoa, que é limpo e posto em maiúsculas; a pessoa **cria** o próprio PIN, que precisa ter 4 dígitos e é guardado como texto; e todas as mensagens com valores passam a usar f-strings, com dinheiro mostrado com duas casas decimais.

## Entrada

A entrada tem o nome, as tentativas de criar o PIN, as tentativas de entrar com o PIN e, depois, as opções do menu com os valores.

## Saída

A saída tem tudo da parte 5, com as mudanças descritas nos passos.

## Exemplos

### Exemplo 1

**Entrada:**

```text
  ana maria 
12a4
123
4321
1111
4321
1
50.5
2
30
3
4
```

**Saída:**

```text
Nome:   ana maria 
Crie um PIN de 4 dígitos: 12a4
PIN inválido.
Crie um PIN de 4 dígitos: 123
PIN inválido.
Crie um PIN de 4 dígitos: 4321
PIN: 1111
PIN incorreto.
PIN: 4321
==============================
CAIXA ELETRÔNICO
==============================
Cliente: ANA MARIA
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 1
Quanto deseja depositar? 50.5
Depósito feito. Novo saldo: R$ 150.50
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 2
Quanto deseja sacar? 30
Saque feito. Novo saldo: R$ 120.50
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 3
EXTRATO
Depósito: R$ 50.50
Saque: R$ 30.00
Movimentos: 2
Maior depósito: R$ 50.50
Maior saque: R$ 30.00
Saldo atual: R$ 120.50
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 4
Até logo, ANA MARIA!
```

### Exemplo 2

**Entrada:**

```text
Léo
1234
0000
1
2
```

**Saída:**

```text
Nome: Léo
Crie um PIN de 4 dígitos: 1234
PIN: 0000
PIN incorreto.
PIN: 1
PIN incorreto.
PIN: 2
PIN incorreto.
Cartão bloqueado.
```

## Passos

1. No começo do programa, peça o nome, tire os espaços das pontas com `strip()` e ponha em maiúsculas com `upper()`.
2. Peça que a pessoa crie um PIN, em um `while True`. O PIN é válido se tem exatamente 4 caracteres e todos são dígitos. Use um `for` e uma marca para conferir os dígitos. Se for inválido, mostre "PIN inválido." e peça de novo.
3. O PIN criado é guardado como **texto**, e nunca vira número: um PIN como `0042` perderia os zeros.
4. A entrada com PIN continua com 3 tentativas, agora comparando com o PIN criado.
5. Depois do cabeçalho, mostre `Cliente:` e o nome limpo, e termine com "Até logo," e o nome.
6. Troque todas as mensagens com valores por f-strings. O dinheiro usa `R$` e `:.2f`, inclusive no extrato.
7. Teste um nome com espaços e maiúsculas misturadas, um PIN com letra, um PIN curto, um PIN começando em 0 e os valores com centavos.

## Requisitos

1. O nome é limpo com `strip()` e `upper()` antes de ser usado.
2. O PIN criado só é aceito com 4 caracteres, todos dígitos, e fica como texto.
3. O PIN digitado é comparado, como texto, com o PIN criado.
4. Todas as mensagens com valores usam f-strings.
5. O dinheiro é mostrado sempre com duas casas decimais, depois de `R$`.
6. Os comentários continuam, e os blocos novos também têm comentários.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- Um PIN como `0042` é aceito e continua com os zeros.
- Um PIN com 3 ou 5 caracteres, ou com uma letra, é recusado.
- Um saldo de 150.5 aparece como `150.50`.
- A saída é igual aos exemplos, linha por linha.
- Nada que ainda não foi ensinado foi usado (nada de `isdigit`, `split` nem `replace`).
