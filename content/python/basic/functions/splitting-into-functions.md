# Um programa grande em um bloco só

Este programa lê três notas, valida cada uma, calcula a média e diz a situação, tudo misturado. Primeiro, a leitura:

```python
nota1 = float(input("Nota 1: "))
while nota1 < 0 or nota1 > 10:
    print("Nota inválida.")
    nota1 = float(input("Nota 1: "))
nota2 = float(input("Nota 2: "))
while nota2 < 0 or nota2 > 10:
    print("Nota inválida.")
    nota2 = float(input("Nota 2: "))
nota3 = float(input("Nota 3: "))
while nota3 < 0 or nota3 > 10:
    print("Nota inválida.")
    nota3 = float(input("Nota 3: "))
```

# O mesmo bloco, a segunda parte

Logo depois da leitura, no mesmo bloco, vêm a média e a situação:

```python
media = (nota1 + nota2 + nota3) / 3
print(f"Média: {media:.1f}")
if media >= 6:
    print("Situação: Aprovado")
else:
    print("Situação: Reprovado")
```

# O que há de repetido

A leitura com validação aparece **três vezes**, quase igual. Quando um trecho se repete, é um sinal: ele merece ser uma função.

# Dividir o problema

Para dividir, liste os **trabalhos** que o programa faz. Cada trabalho vira uma função.

1. Ler uma nota válida
2. Calcular a média de três notas
3. Dizer a situação a partir da média
4. Juntar tudo e conversar com a pessoa (a `main`)

# Um trabalho por função

Uma boa função faz **uma coisa só**, e o nome diz qual. Se o nome precisa de um "e" (`ler_e_calcular`), é provável que sejam duas funções.

| Função | Faz | Recebe | Devolve |
|---|---|---|---|
| `ler_nota` | Lê uma nota válida | O número da nota | A nota |
| `calcular_media` | Calcula a média | Três notas | A média |
| `situacao` | Decide a situação | A média | "Aprovado" ou "Reprovado" |

# Primeira função: ler uma nota

A repetição de validação vai para uma função. O `return` dentro do laço sai da função assim que a nota é válida.

```python
def ler_nota(numero):
    while True:
        nota = float(input(f"Nota {numero}: "))
        if nota >= 0 and nota <= 10:
            return nota
        print("Nota inválida.")
```

# Duas funções de cálculo

Elas **não leem** e **não mostram** nada: recebem valores, devolvem o resultado. Por isso podem ser usadas em qualquer programa.

```python
def calcular_media(a, b, c):
    return (a + b + c) / 3

def situacao(media):
    if media >= 6:
        return "Aprovado"
    return "Reprovado"
```

# A main junta tudo

Só a `main` conversa com a pessoa: lê, chama as funções, mostra. Repare como ela fica curta e conta a história do programa.

```python
def main():
    n1 = ler_nota(1)
    n2 = ler_nota(2)
    n3 = ler_nota(3)
    media = calcular_media(n1, n2, n3)
    print(f"Média: {media:.1f}")
    print(f"Situação: {situacao(media)}")

main()
```

# O programa completo: as funções

```python
def ler_nota(numero):
    while True:
        nota = float(input(f"Nota {numero}: "))
        if nota >= 0 and nota <= 10:
            return nota
        print("Nota inválida.")

def calcular_media(a, b, c):
    return (a + b + c) / 3

def situacao(media):
    if media >= 6:
        return "Aprovado"
    return "Reprovado"
```

# O programa completo: a main

Depois das funções vêm a `main` e uma chamada no fim. Mesmo comportamento do programa de bloco único.

```python
def main():
    n1 = ler_nota(1)
    n2 = ler_nota(2)
    n3 = ler_nota(3)
    media = calcular_media(n1, n2, n3)
    print(f"Média: {media:.1f}")
    print(f"Situação: {situacao(media)}")

main()
```

:::output
Nota 1: 7
Nota 2: 11
Nota inválida.
Nota 2: 5
Nota 3: 6
Média: 6.0
Situação: Aprovado
:::

# Ganhos da divisão

- Cada função é pequena e tem um nome que explica o que faz
- A leitura com validação foi escrita **uma vez**
- Dá para testar uma função sozinha, sem rodar o programa inteiro
- Mudar a regra de aprovação mexe em um só lugar

# Testando uma função sozinha

Como as funções de cálculo só recebem e devolvem, dá para testá-las com valores que você escolhe, sem digitar nada.

```python
print(calcular_media(7, 6, 5))
print(situacao(5.9))
print(situacao(6))
```

:::output
6.0
Reprovado
Aprovado
:::

:::callout{type="tip"}
Teste os limites: a média 5.9 e a média 6 são o que separa uma situação da outra.
:::

# Funções que respondem True ou False

Uma função pode responder a uma pergunta, devolvendo `True` ou `False`. Com um nome em forma de pergunta, o `if` fica quase uma frase.

```python
def tem_digito(texto):
    for letra in texto:
        if letra in "0123456789":
            return True
    return False

if tem_digito("abc7"):
    print("tem número")
```

:::output
tem número
:::

# O return dentro do for

O `return True` dentro do laço encerra a função na primeira vez que acha um dígito. O `return False` só acontece se o laço terminar sem achar nenhum.

```python
def tem_digito(texto):
    for letra in texto:
        if letra in "0123456789":
            return True
    return False
```

:::callout{type="mistake"}
O `return False` precisa ficar **fora** do laço. Dentro, a função desistiria já na primeira letra que não fosse um dígito.
:::

# Um erro comum: return False dentro do laço

Com o `return False` no lugar errado, a resposta fica errada sem nenhum aviso.

```python
def tem_digito(texto):
    for letra in texto:
        if letra in "0123456789":
            return True
        return False

print(tem_digito("abc7"))
```

:::output
False
:::

# Quando dividir

Divida quando houver um trecho repetido, uma tarefa com nome claro, ou um bloco que ficou longo demais para ler de uma vez. Não divida só por dividir: uma função de uma linha que ninguém reaproveita só atrapalha.

# O que vimos

- Procure trechos repetidos e tarefas com nome claro: cada um é uma função
- Uma função faz uma coisa só, e o nome diz qual
- Funções de cálculo recebem e devolvem; só a `main` usa `input` e `print`
- Dá para testar uma função sozinha com valores escolhidos
- Funções que respondem a uma pergunta devolvem `True` ou `False`
- Em uma busca, o `return False` fica fora do laço
