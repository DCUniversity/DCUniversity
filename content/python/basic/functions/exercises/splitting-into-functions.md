# Celsius para Fahrenheit

Escreva um programa com a função `celsius_para_fahrenheit(c)`, que devolve a temperatura em Fahrenheit (`c * 9 / 5 + 32`), e a função `main()`, que lê uma temperatura em Celsius e mostra a de Fahrenheit com uma casa decimal. Só a `main` usa `input` e `print`.

## Entrada

A entrada tem uma linha, com a temperatura em Celsius (pode ter ponto decimal e ser negativa).

## Saída

A saída é uma linha, no formato `212.0`.

## Exemplos

### Exemplo 1

**Entrada:** 100

**Saída:**

```text
212.0
```

### Exemplo 2

**Entrada:** 37

**Saída:**

```text
98.6
```

### Exemplo 3

**Entrada:** -40

**Saída:**

```text
-40.0
```

## Começo

Defina celsius_para_fahrenheit(c) com return e uma main() que lê a temperatura com input(), sem mensagem dentro dos parênteses, e mostra o resultado. Chame a main() no fim.

## Testes

### Teste 1

**Entrada:** 0

**Saída:**

```text
32.0
```

### Teste 2

**Entrada:** 36.6

**Saída:**

```text
97.9
```

## Verificações

- define a função `celsius_para_fahrenheit(c)`
- define a função `main()`

# Contar vogais

Escreva um programa com a função `contar_vogais(texto)`, que devolve quantas vogais (a, e, i, o, u, sem diferenciar maiúsculas) o texto tem, e a função `main()`, que lê um texto e mostra a contagem.

## Entrada

A entrada tem uma linha, com um texto.

## Saída

A saída é uma linha, no formato `Vogais: 6`.

## Exemplos

### Exemplo 1

**Entrada:** Universidade

**Saída:**

```text
Vogais: 6
```

### Exemplo 2

**Entrada:** rhythm

**Saída:**

```text
Vogais: 0
```

## Começo

Defina contar_vogais(texto) com return e uma main() que lê o texto com input(), sem mensagem dentro dos parênteses, e mostra a contagem. Chame a main() no fim.

## Testes

### Teste 1

**Entrada:** AEIOU aeiou

**Saída:**

```text
Vogais: 10
```

### Teste 2

**Entrada:** xyz

**Saída:**

```text
Vogais: 0
```

## Verificações

- define a função `contar_vogais(texto)`
- define a função `main()`

# Palíndromo em funções

Escreva um programa com a função `inverter(texto)`, que devolve o texto ao contrário, e a função `eh_palindromo(texto)`, que **chama** `inverter` e devolve `True` se o texto, em minúsculas, é igual ao seu inverso. A `main` lê uma palavra e mostra "Sim" ou "Não".

## Entrada

A entrada tem uma linha, com uma palavra.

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

## Começo

Defina inverter(texto) e eh_palindromo(texto), que chama inverter, e uma main() que lê a palavra com input(), sem mensagem dentro dos parênteses. Chame a main() no fim.

## Testes

### Teste 1

**Entrada:** ab

**Saída:**

```text
Não
```

### Teste 2

**Entrada:** Ovo

**Saída:**

```text
Sim
```

## Verificações

- define a função `inverter(texto)`
- define a função `eh_palindromo(texto)`

# Maior e menor

Escreva um programa com a função `maior(lista)`, que devolve o maior item de uma lista, e a função `menor(lista)`, que devolve o menor. A `main` lê quatro números inteiros, guarda-os em uma lista e mostra o maior e o menor. Não use `max()` nem `min()`.

## Entrada

A entrada tem quatro linhas, cada uma com um número inteiro.

## Saída

A saída tem duas linhas.

## Exemplos

### Exemplo 1

**Entrada:**

```text
4
9
2
7
```

**Saída:**

```text
Maior: 9
Menor: 2
```

### Exemplo 2

**Entrada:**

```text
-3
-1
-8
-5
```

**Saída:**

```text
Maior: -1
Menor: -8
```

## Começo

Defina maior(lista) e menor(lista) com o padrão do maior e do menor, e uma main() que lê os quatro números com input(), sem mensagem dentro dos parênteses. Chame a main() no fim.

## Testes

### Teste 1

**Entrada:**

```text
0
0
0
0
```

**Saída:**

```text
Maior: 0
Menor: 0
```

### Teste 2

**Entrada:**

```text
1
2
3
4
```

**Saída:**

```text
Maior: 4
Menor: 1
```

### Teste 3

**Entrada:**

```text
4
3
2
1
```

**Saída:**

```text
Maior: 4
Menor: 1
```

## Verificações

- define a função `maior(lista)`
- define a função `menor(lista)`
- não usa `max()`
- não usa `min()`

# Dividir um programa

O programa abaixo está em um bloco só e repete a mesma verificação duas vezes. Reescreva-o com uma função `ler_positivo(mensagem)`, que repete a pergunta até a pessoa digitar um número maior que zero e devolve esse número, e com uma `main`.

```python
a = float(input("Base: "))
while a <= 0:
    print("Valor inválido.")
    a = float(input("Base: "))
b = float(input("Altura: "))
while b <= 0:
    print("Valor inválido.")
    b = float(input("Altura: "))
print(a * b / 2)
```

## Entrada

A entrada tem os valores digitados, um por linha, até haver uma base e uma altura válidas.

## Saída

A saída tem as perguntas, as mensagens de erro e a área do triângulo.

## Exemplos

### Exemplo 1

**Entrada:**

```text
-1
4
0
3
```

**Saída:**

```text
Base: -1
Valor inválido.
Base: 4
Altura: 0
Valor inválido.
Altura: 3
6.0
```

## Começo

```python
a = float(input("Base: "))
while a <= 0:
    print("Valor inválido.")
    a = float(input("Base: "))
b = float(input("Altura: "))
while b <= 0:
    print("Valor inválido.")
    b = float(input("Altura: "))
print(a * b / 2)
```

## Testes

### Teste 1

**Entrada:**

```text
1
1
```

**Saída:**

```text
Base: 1
Altura: 1
0.5
```

### Teste 2

**Entrada:**

```text
0
-2
10
0.5
```

**Saída:**

```text
Base: 0
Valor inválido.
Base: -2
Valor inválido.
Base: 10
Altura: 0.5
2.5
```

## Verificações

- define a função `ler_positivo(mensagem)`
- define a função `main()`
- usa `ler_positivo()` exatamente 2 vezes
- usa `while` exatamente 1 vez

# Mini-projeto: Verificador de senha em funções

Reescreva o "Verificador de senha" com uma função para cada regra, cada uma devolvendo `True` ou `False`: `tem_tamanho(senha)` (pelo menos 8 caracteres), `tem_digito(senha)`, `tem_maiuscula(senha)` e `sem_espacos(senha)`. A `main` é o único lugar com `input` e `print`: lê a senha, chama as quatro funções, mostra uma linha para cada regra que falhou e o veredito.

## Entrada

A entrada tem uma linha, com a senha. A mensagem do `input` é `Senha: `.

## Saída

A saída tem a pergunta, uma linha para cada regra que falhou (na ordem: tamanho, dígito, maiúscula, espaço) e o veredito.

## Exemplos

### Exemplo 1

**Entrada:** Senha123

**Saída:**

```text
Senha: Senha123
Senha forte
```

### Exemplo 2

**Entrada:** senha

**Saída:**

```text
Senha: senha
Falhou: menos de 8 caracteres
Falhou: sem dígito
Falhou: sem letra maiúscula
Senha fraca
```

### Exemplo 3

**Entrada:** Abc 1234

**Saída:**

```text
Senha: Abc 1234
Falhou: tem espaço
Senha fraca
```

### Exemplo 4

**Entrada:** Abcdefg1

**Saída:**

```text
Senha: Abcdefg1
Senha forte
```

### Exemplo 5

**Entrada:** Abcdef1

**Saída:**

```text
Senha: Abcdef1
Falhou: menos de 8 caracteres
Senha fraca
```

## Requisitos

1. Cada regra está na sua função, com um `return`, e nenhuma função de regra usa `print` nem `input`.
2. `main()` é o único lugar que usa `input` e `print`, e é chamada uma vez, na última linha.
3. As regras são as mesmas do verificador anterior, e os veredictos são os mesmos para as mesmas senhas.
4. Em `tem_digito` e `tem_maiuscula`, o `return False` fica fora do laço.
5. Um contador de falhas decide entre "Senha forte" e "Senha fraca".
6. Cada função tem um comentário que diz o que ela confere e o que devolve.

## Antes de enviar

- O programa roda sem erro com os cinco exemplos.
- A saída é igual ao exemplo, linha por linha.
- Uma senha de exatamente 8 caracteres, com dígito e maiúscula, é forte (Exemplo 4).
- Cada função de regra pode ser testada sozinha, com `print(tem_digito("abc7"))`.
- Nada que ainda não foi ensinado foi usado (nada de `isdigit`, `isupper` nem `any`).

# Projeto guiado: Caixa eletrônico, parte 8

Reescreva o arquivo `caixa.py` da parte 7 com funções, **sem mudar o comportamento**: para as mesmas entradas, a saída deve ser a mesma, linha por linha. As funções são `depositar(saldo, valor)`, `sacar(saldo, valor)`, `mostrar_extrato(movimentos, saldo)` e `main()`.

## Entrada

A entrada é a mesma da parte 7: o nome, o PIN a criar, o PIN de entrada e as opções do menu com os valores.

## Saída

A saída é a mesma da parte 7.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Léo
1234
1234
2
500
1
-5
1
25
3
4
```

**Saída:**

```text
Nome: Léo
Crie um PIN de 4 dígitos: 1234
PIN: 1234
==============================
CAIXA ELETRÔNICO
==============================
Cliente: LÉO
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 2
Quanto deseja sacar? 500
Saldo insuficiente.
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 1
Quanto deseja depositar? -5
Valor inválido.
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 1
Quanto deseja depositar? 25
Depósito feito. Novo saldo: R$ 125.00
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 3
EXTRATO
Depósito: R$ 25.00
Movimentos: 1
Maior depósito: R$ 25.00
Maior saque: R$ 0.00
Saldo atual: R$ 125.00
1 - Depositar
2 - Sacar
3 - Extrato
4 - Sair
Escolha uma opção: 4
Até logo, LÉO!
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

## Requisitos

1. As funções `depositar`, `sacar`, `mostrar_extrato` e `main` existem, com os parâmetros pedidos. `depositar` devolve o novo saldo, e `sacar` devolve o novo saldo ou o mesmo saldo se o saque não puder ser feito. `mostrar_extrato` percorre a lista e mostra o extrato.
2. `depositar` e `sacar` não leem do teclado, e o saldo volta a quem chamou com `return`, sem variável global. A conversa com a pessoa (os `input`) fica na `main`, que lê e grava o saldo da conta em `contas[pin]`.
3. O comportamento é idêntico ao da parte 7, inclusive as mensagens.
4. A lista de movimentos continua sendo atualizada a cada depósito ou saque feito.
5. `main()` é chamada uma única vez, na última linha.
6. Os comentários continuam, e cada função nova tem um comentário que diz o que ela devolve.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- A saída é igual à da parte 7 para as mesmas entradas. Antes de mexer, rode a parte 7 com os exemplos e guarde as saídas: elas são o seu teste.
- Nenhuma função usa uma variável global para guardar o saldo.
- Um saque maior que o saldo e um depósito de zero ou menos continuam sendo recusados.
- Nada que ainda não foi ensinado foi usado (nada de variáveis globais alteradas dentro de funções).

# Projeto final: Validador de CPF

Este é um dos dois projetos finais do nível Básico. Faça-o **sozinho**, sem passo a passo: tudo o que você precisa foi ensinado nos oito grupos. Escreva um programa que diga se um CPF é válido. Use apenas CPFs de teste, nunca um CPF real.

**A regra do CPF.** Um CPF tem 11 dígitos. Os dois últimos são **dígitos verificadores**, calculados a partir dos anteriores.

1. **Primeiro dígito:** multiplique os 9 primeiros dígitos pelos pesos 10, 9, 8, 7, 6, 5, 4, 3 e 2, nesta ordem, e some os resultados. Seja `r` o resto da divisão dessa soma por 11. O dígito é 0 se `r` for menor que 2, e `11 − r` nos outros casos.
2. **Segundo dígito:** faça o mesmo com os 10 primeiros dígitos (os 9 iniciais mais o primeiro dígito verificador), com os pesos 11, 10, 9, 8, 7, 6, 5, 4, 3 e 2.
3. Um CPF com **todos os dígitos iguais** (como 111.111.111-11) é recusado, embora passe na conta.

**Exemplo de conta, para o CPF 529.982.247-25:** os 9 primeiros dígitos são 5, 2, 9, 9, 8, 2, 2, 4 e 7. A soma com os pesos 10 a 2 é 295; o resto da divisão por 11 é 9; o primeiro dígito é `11 − 9 = 2`. Com o 2 incluído, a soma com os pesos 11 a 2 é 347; o resto é 6; o segundo dígito é `11 − 6 = 5`. Os dígitos 2 e 5 são os do CPF, então ele é válido.

## Entrada

A entrada tem vários CPFs, um por linha, terminando com `fim`. A pessoa pode digitar o CPF com ou sem pontos e traço, e com espaços nas pontas. A mensagem do `input` é `CPF (fim para sair): `.

## Saída

Para cada CPF, uma linha: `CPF válido` ou `CPF inválido`.

## Exemplos

### Exemplo 1

**Entrada:**

```text
529.982.247-25
111.111.111-11
123
fim
```

**Saída:**

```text
CPF (fim para sair): 529.982.247-25
CPF válido
CPF (fim para sair): 111.111.111-11
CPF inválido
CPF (fim para sair): 123
CPF inválido
CPF (fim para sair): fim
```

### Exemplo 2

**Entrada:**

```text
12345678909
123.456.789-10
5299822472a
fim
```

**Saída:**

```text
CPF (fim para sair): 12345678909
CPF válido
CPF (fim para sair): 123.456.789-10
CPF inválido
CPF (fim para sair): 5299822472a
CPF inválido
CPF (fim para sair): fim
```

## Requisitos

1. O programa repete a pergunta até a pessoa digitar `fim`.
2. O CPF é limpo antes de ser conferido: tira os espaços das pontas e remove pontos e traços. Ele continua sendo **texto**.
3. O programa recusa um CPF que não tenha exatamente 11 caracteres ou que tenha um caractere que não seja dígito.
4. O programa recusa um CPF com todos os dígitos iguais.
5. Uma função calcula um dígito verificador a partir de um texto e do primeiro peso, e é usada para os dois dígitos.
6. Há funções com um trabalho só (por exemplo, limpar, conferir os dígitos, calcular um dígito, decidir se é válido), e `main()` é a única que usa `input` e `print`.
7. Os comentários explicam a regra do CPF e cada função.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- A saída é igual ao exemplo, linha por linha.
- Teste também 111.444.777-35 (válido) e 390.533.447-05 (válido).
- Teste um CPF com os dígitos verificadores trocados, um com 10 dígitos e um com letras.
- Nenhum CPF real foi usado em testes ou em comentários.

# Projeto final: Calculadora de troco

Este é o segundo projeto final do nível Básico. Faça-o **sozinho**, sem passo a passo. Escreva um programa que calcule o troco de uma compra, dizendo quantas notas e moedas de cada valor devem ser devolvidas.

**Dinheiro em centavos.** Contas com `float` podem errar nos centavos (lembra do `0.1 + 0.2`?). Por isso, este programa trabalha com **números inteiros de centavos**: R$ 37,45 é digitado como `3745`. Para mostrar um valor em reais, divida por 100 e use `:.2f`.

**Os valores de cédulas e moedas**, em centavos, do maior para o menor: 20000, 10000, 5000, 2000, 1000, 500, 200, 100, 50, 25, 10, 5 e 1.

**A ideia.** Comece pelo maior valor. Quantas vezes ele cabe no troco? Use `//` para saber, e `%` para ver o que sobrou. Repita com o próximo valor, até o troco acabar.

## Entrada

A entrada tem duas linhas, com números inteiros de centavos: o valor devido e o valor pago. As mensagens do `input` são `Valor devido (centavos): ` e `Valor pago (centavos): `.

## Saída

Se o valor pago for menor que o devido, o programa mostra `Pagamento insuficiente.` e termina. Caso contrário, mostra o troco em reais e uma linha `quantidade x R$ valor` para cada valor que aparece no troco, do maior para o menor.

## Exemplos

### Exemplo 1

**Entrada:**

```text
3745
10000
```

**Saída:**

```text
Valor devido (centavos): 3745
Valor pago (centavos): 10000
Troco: R$ 62.55
1 x R$ 50.00
1 x R$ 10.00
1 x R$ 2.00
1 x R$ 0.50
1 x R$ 0.05
```

### Exemplo 2

**Entrada:**

```text
199
20000
```

**Saída:**

```text
Valor devido (centavos): 199
Valor pago (centavos): 20000
Troco: R$ 198.01
1 x R$ 100.00
1 x R$ 50.00
2 x R$ 20.00
1 x R$ 5.00
1 x R$ 2.00
1 x R$ 1.00
1 x R$ 0.01
```

### Exemplo 3

**Entrada:**

```text
1000
500
```

**Saída:**

```text
Valor devido (centavos): 1000
Valor pago (centavos): 500
Pagamento insuficiente.
```

### Exemplo 4

**Entrada:**

```text
5000
5000
```

**Saída:**

```text
Valor devido (centavos): 5000
Valor pago (centavos): 5000
Troco: R$ 0.00
```

## Requisitos

1. Os valores de cédulas e moedas ficam em uma **lista**, do maior para o menor, e o programa percorre essa lista com `for`.
2. O número de cédulas ou moedas de cada valor vem de `//`, e o que sobra vem de `%`.
3. Só os valores que aparecem no troco são mostrados.
4. Um pagamento menor que o devido é recusado, sem erro.
5. Pagar o valor exato dá troco zero, sem nenhuma linha de cédulas.
6. Uma função calcula as quantidades a partir do troco e da lista, e `main()` é a única que usa `input` e `print`.
7. Os comentários explicam a ideia do `//` e do `%`.

## Antes de enviar

- O programa roda sem erro com os quatro exemplos.
- A saída é igual ao exemplo, linha por linha.
- Teste com um troco de 1 centavo, com um troco só de moedas e com um troco grande.
- A soma de (quantidade × valor) de todas as linhas é igual ao troco.
- Nada que ainda não foi ensinado foi usado (nada de `round`, `sum` nem `float`).
