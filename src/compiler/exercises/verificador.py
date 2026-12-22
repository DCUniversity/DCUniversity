"""Verificador dos exercícios do DCUniversity. Não mude este arquivo.

Cada exercício começa com duas linhas:

    from verificador import testar
    testar(__file__)

Quando você roda o exercício, testar() roda o seu programa de novo, uma vez para
cada caso, digitando a entrada do caso por você, e compara o que ele mostrou
com o que era esperado. Depois mostra quantos casos deram certo.
"""

import ast
import builtins
import io
import json
import os
import subprocess
import sys
import tokenize

# Os testes de cada arquivo: os casos (a entrada digitada e a saída esperada) e
# as verificações do código.
CASOS = json.loads("{}")

# A linha que separa a pergunta (em cima) do seu código (embaixo).
MARCA = "# ---------- Escreva seu código abaixo ----------"

# Quanto tempo cada caso pode levar, em segundos.
TEMPO_LIMITE = float(os.environ.get("DCU_TEMPO_LIMITE", "10"))

# Avisa a segunda execução (a do teste) de que ela é um teste.
DENTRO_DO_TESTE = "DCU_DENTRO_DO_TESTE"


def _mostrar_o_que_foi_digitado():
    # No terminal, o que você digita depois de uma mensagem como "Nome: " aparece
    # na mesma linha. No teste ninguém digita, então o valor é mostrado aqui.
    ler = builtins.input

    def input_do_teste(mensagem=""):
        valor = ler(mensagem)
        if mensagem != "":
            print(valor)
        return valor

    builtins.input = input_do_teste


def _limpar(texto):
    # Ignora espaços no fim das linhas e linhas vazias no fim.
    linhas = [linha.rstrip() for linha in texto.replace("\r\n", "\n").split("\n")]
    while linhas and linhas[-1] == "":
        linhas.pop()
    return linhas


def _recuar(texto):
    linhas = _limpar(texto)
    if not linhas:
        return "    (nada)"
    return "\n".join("    " + linha for linha in linhas)


def _rodar_caso(arquivo, caso):
    ambiente = dict(os.environ)
    ambiente[DENTRO_DO_TESTE] = "1"
    ambiente["PYTHONIOENCODING"] = "utf-8"
    ambiente["PYTHONUTF8"] = "1"
    return subprocess.run(
        [sys.executable, arquivo],
        input=caso["input"],
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        env=ambiente,
        timeout=TEMPO_LIMITE,
    )


def _seu_codigo(arquivo):
    # Só a parte embaixo da linha marcada: a pergunta em cima não conta.
    with open(arquivo, encoding="utf-8") as f:
        texto = f.read()
    if MARCA in texto:
        return texto.split(MARCA, 1)[1]
    return texto


_PALAVRAS = {"if", "elif", "else", "while", "for", "break", "continue", "return", "del", "not", "and", "or"}


def _contar(arvore, fichas, alvo):
    # Quantas vezes o alvo aparece no código.
    if alvo in _PALAVRAS:
        return sum(1 for f in fichas if f.type == tokenize.NAME and f.string == alvo)
    if alvo == "in":
        return sum(
            1
            for n in ast.walk(arvore)
            if isinstance(n, ast.Compare)
            for op in n.ops
            if isinstance(op, (ast.In, ast.NotIn))
        )
    if alvo == "while True":
        return sum(
            1
            for n in ast.walk(arvore)
            if isinstance(n, ast.While) and isinstance(n.test, ast.Constant) and n.test.value is True
        )
    if alvo == "f-string":
        return sum(1 for n in ast.walk(arvore) if isinstance(n, ast.JoinedStr))
    if alvo == "fatia":
        return sum(1 for n in ast.walk(arvore) if isinstance(n, ast.Slice))
    nome = alvo[:-2]
    if nome.startswith("."):
        return sum(
            1
            for n in ast.walk(arvore)
            if isinstance(n, ast.Call) and isinstance(n.func, ast.Attribute) and n.func.attr == nome[1:]
        )
    return sum(
        1
        for n in ast.walk(arvore)
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == nome
    )


def _chamadas(arvore, nome):
    return [
        n
        for n in ast.walk(arvore)
        if isinstance(n, ast.Call) and isinstance(n.func, ast.Name) and n.func.id == nome
    ]


def _vezes(n):
    return "1 vez" if n == 1 else f"{n} vezes"


def _conferir(v, codigo, arvore, fichas):
    # Devolve None quando a verificação deu certo, ou o motivo de não ter dado.
    tipo = v["kind"]
    if tipo == "uses":
        return None if _contar(arvore, fichas, v["target"]) > 0 else f"não encontrei {v['target']} no seu código"
    if tipo == "avoids":
        n = _contar(arvore, fichas, v["target"])
        return None if n == 0 else f"o seu código usa {v['target']} ({_vezes(n)})"
    if tipo == "count":
        n = _contar(arvore, fichas, v["target"])
        return None if n == v["count"] else f"usou {_vezes(n)}"
    if tipo == "printValues":
        if any(len(c.args) >= 2 for c in _chamadas(arvore, "print")):
            return None
        return "nenhum print recebe valores separados por vírgula"
    if tipo == "range3":
        if any(len(c.args) == 3 for c in _chamadas(arvore, "range")):
            return None
        return "nenhum range() recebe 3 valores"
    if tipo == "comments":
        n = sum(1 for f in fichas if f.type == tokenize.COMMENT)
        return None if n >= v["count"] else f"encontrei {n} comentário(s)"
    if tipo == "blankLine":
        linhas = [linha.strip() for linha in codigo.split("\n")]
        for i in range(1, len(linhas) - 1):
            if linhas[i] == "" and linhas[i - 1] != "" and any(linha != "" for linha in linhas[i + 1:]):
                return None
        return "não há linha em branco entre duas linhas de código"
    if tipo == "defines":
        for n in ast.walk(arvore):
            if isinstance(n, ast.FunctionDef) and n.name == v["name"]:
                nomes = [a.arg for a in n.args.args]
                if nomes == v["params"]:
                    return None
                return f"a função {v['name']} tem os parâmetros ({', '.join(nomes)})"
        return f"não encontrei def {v['name']}"
    return "verificação desconhecida"


def _verificar_codigo(arquivo, verificacoes):
    # Mostra o resultado de cada verificação e devolve quantas deram certo.
    if not verificacoes:
        return 0
    codigo = _seu_codigo(arquivo)
    try:
        arvore = ast.parse(codigo)
        fichas = list(tokenize.generate_tokens(io.StringIO(codigo).readline))
    except (SyntaxError, tokenize.TokenError):
        for v in verificacoes:
            print(f"Código: {v['text']}: não deu para conferir (o programa tem um erro de sintaxe)")
        return 0
    certas = 0
    for v in verificacoes:
        motivo = _conferir(v, codigo, arvore, fichas)
        if motivo is None:
            certas += 1
            print(f"Código: {v['text']}: certo")
        else:
            print(f"Código: {v['text']}: errado ({motivo})")
    return certas


def testar(arquivo):
    if os.environ.get(DENTRO_DO_TESTE) == "1":
        # Esta é a execução do teste: o programa do aluno roda normalmente.
        _mostrar_o_que_foi_digitado()
        return

    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    nome = os.path.basename(arquivo)
    testes = CASOS.get(nome)
    if testes is None:
        print(f"Não há testes para {nome}.")
        sys.exit(1)
    casos = testes["cases"]
    verificacoes = testes["checks"]

    certos = 0
    for caso in casos:
        try:
            resultado = _rodar_caso(arquivo, caso)
        except subprocess.TimeoutExpired:
            print(f"{caso['name']}: demorou demais (mais de {TEMPO_LIMITE:g} segundos).")
            print("    Um while que nunca para? Ou um input() a mais?")
            continue
        if resultado.returncode != 0:
            print(f"{caso['name']}: o programa parou com um erro")
            if "EOFError" in resultado.stderr:
                print("    O programa leu mais linhas do que este caso tem.")
                print("    Entrada do caso:")
                print(_recuar(caso["input"]))
            print(_recuar(resultado.stderr))
            continue
        if _limpar(resultado.stdout) == _limpar(caso["output"]):
            certos += 1
            print(f"{caso['name']}: certo")
        else:
            print(f"{caso['name']}: errado")
            print("    Entrada:")
            print(_recuar(caso["input"]))
            print("    Esperado:")
            print(_recuar(caso["output"]))
            print("    Seu programa mostrou:")
            print(_recuar(resultado.stdout))

    certos += _verificar_codigo(arquivo, verificacoes)
    print()
    print(f"{certos} de {len(casos) + len(verificacoes)} verificações certas.")
    sys.exit(0)
