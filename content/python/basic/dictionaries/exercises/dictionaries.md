# Nota pelo nome

Escreva um programa com o dicionário `{"Ana": 8, "Bia": 9, "Caio": 7}`. O programa lê o nome de um aluno e mostra a nota dele. Se o nome não estiver no dicionário, mostra "Aluno não encontrado." e não pode dar `KeyError`.

## Entrada

A entrada tem uma linha, com o nome. Leia com `input()`, com a mensagem `Nome: `.

## Saída

A saída tem a nota, ou a mensagem de que o aluno não foi encontrado.

## Exemplos

### Exemplo 1

**Entrada:** Bia

**Saída:**

```text
Nome: Bia
9
```

### Exemplo 2

**Entrada:** Zé

**Saída:**

```text
Nome: Zé
Aluno não encontrado.
```

## Começo

Leia o nome com input("Nome: ") e mostre a nota, sem dar KeyError quando o nome não existe.

## Testes

### Teste 1

**Entrada:** Caio

**Saída:**

```text
Nome: Caio
7
```

### Teste 2

**Entrada:** ana

**Saída:**

```text
Nome: ana
Aluno não encontrado.
```

# Trocar e acrescentar

Escreva um programa que comece com o dicionário `{"maçã": 3, "pera": 5}`. Troque a quantidade de `pera` para 7, acrescente `uva` com 4, mostre o dicionário e mostre quantos pares ele tem. Use a mesma forma, `d[chave] = valor`, para os dois casos.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem duas linhas: o dicionário e o número de pares.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
{'maçã': 3, 'pera': 7, 'uva': 4}
3
```

## Começo

Troque a pera e acrescente a uva com d[chave] = valor, e mostre o dicionário e o número de pares.

# Apagando uma chave

Escreva um programa com o dicionário `{"a": 1, "b": 2, "c": 3}`. O programa lê uma chave. Se ela existir, apaga o par com `del` e mostra o dicionário que sobrou. Se não existir, mostra "Chave não existe." e nada é apagado.

## Entrada

A entrada tem uma linha, com a chave. Leia com `input()`, com a mensagem `Chave: `.

## Saída

A saída tem o dicionário que sobrou, ou a mensagem de que a chave não existe.

## Exemplos

### Exemplo 1

**Entrada:** b

**Saída:**

```text
Chave: b
{'a': 1, 'c': 3}
```

### Exemplo 2

**Entrada:** z

**Saída:**

```text
Chave: z
Chave não existe.
```

## Começo

Leia a chave com input("Chave: ") e, se ela existir, apague o par com del e mostre o dicionário.

## Testes

### Teste 1

**Entrada:** a

**Saída:**

```text
Chave: a
{'b': 2, 'c': 3}
```

### Teste 2

**Entrada:** B

**Saída:**

```text
Chave: B
Chave não existe.
```

## Verificações

- usa `del`

# Ficha de uma pessoa

Escreva um programa com um dicionário que descreva uma pessoa: `nome` é "Ana", `idade` é 20 e `cidade` é "Recife". Mostre a frase com o nome e a cidade, depois some 10 à idade, **no próprio dicionário**, e mostre a idade nova e o dicionário inteiro.

## Entrada

Este programa não lê nada do teclado.

## Saída

A saída tem três linhas, como no exemplo.

## Exemplos

### Exemplo 1

**Entrada:** nenhuma

**Saída:**

```text
Ana mora em Recife
Daqui a 10 anos terá 30 anos
{'nome': 'Ana', 'idade': 30, 'cidade': 'Recife'}
```

## Começo

Crie o dicionário da pessoa, mostre a frase, some 10 à idade dentro do dicionário e mostre a idade nova e o dicionário.

# Mini-projeto: Agenda de contatos

Escreva um programa que mantenha uma agenda de telefones. O código já começa com o dicionário `{"Ana": "9999-1111", "Bia": "9888-2222", "Caio": "9777-3333"}`. O programa busca um contato pelo nome, cria ou atualiza um contato, apaga um contato e, no fim, mostra quantos contatos a agenda tem e a agenda inteira.

## Entrada

A entrada tem quatro linhas: o nome a buscar, o nome do contato novo, o telefone dele e o nome do contato a apagar. Os telefones são textos, como `9999-1111`.

## Saída

A saída tem as linhas descritas nos requisitos, na ordem dos exemplos.

## Exemplos

### Exemplo 1

**Entrada:**

```text
Bia
Davi
9666-4444
Ana
```

**Saída:**

```text
Buscar contato: Bia
Telefone: 9888-2222
Novo contato: Davi
Telefone do novo contato: 9666-4444
Contato adicionado.
Apagar contato: Ana
Contato apagado.
Contatos: 3
{'Bia': '9888-2222', 'Caio': '9777-3333', 'Davi': '9666-4444'}
```

### Exemplo 2

**Entrada:**

```text
Zé
Bia
9000-0000
Eva
```

**Saída:**

```text
Buscar contato: Zé
Contato não encontrado.
Novo contato: Bia
Telefone do novo contato: 9000-0000
Contato atualizado.
Apagar contato: Eva
Contato não existe.
Contatos: 3
{'Ana': '9999-1111', 'Bia': '9000-0000', 'Caio': '9777-3333'}
```

## Requisitos

1. A agenda começa com os três contatos do enunciado, em um dicionário, com os telefones como texto.
2. A busca usa `in` e mostra "Contato não encontrado." quando o nome não existe, sem `KeyError`.
3. O contato novo é criado com `agenda[nome] = telefone`; se o nome já existia, o telefone é trocado e a mensagem é "Contato atualizado."
4. A remoção usa `del`, só quando o nome existe; senão mostra "Contato não existe."
5. A contagem final vem de `len()`, e não é digitada à mão.
6. Nenhum laço é usado: percorrer um dicionário vem no próximo deck.
7. O código tem comentários que explicam cada parte.

## Antes de enviar

- O programa roda sem erro com os dois exemplos.
- A saída é igual aos exemplos, linha por linha.
- Buscar ou apagar um nome que não existe não dá erro.
- Um nome que já existe tem o telefone trocado, e a agenda não ganha um contato repetido.
- Nada que ainda não foi ensinado foi usado (nada de `for` sobre o dicionário, de `items()` nem de `get`).
