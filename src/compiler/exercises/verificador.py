"""Verificador dos exercícios do DCUniversity. Não mude este arquivo.

Cada exercício começa com duas linhas:

    from verificador import testar
    testar(__file__)

Quando você roda o exercício, testar() roda o seu programa de novo, uma vez para
cada caso, digitando a entrada do caso por você, e compara o que ele mostrou
com o que era esperado. Depois mostra quantos casos deram certo.
"""

import builtins
import json
import os
import subprocess
import sys

# Os casos de cada arquivo: a entrada digitada e a saída esperada.
CASOS = json.loads("{}")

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


def testar(arquivo):
    if os.environ.get(DENTRO_DO_TESTE) == "1":
        # Esta é a execução do teste: o programa do aluno roda normalmente.
        _mostrar_o_que_foi_digitado()
        return

    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8")
    nome = os.path.basename(arquivo)
    casos = CASOS.get(nome)
    if casos is None:
        print(f"Não há testes para {nome}.")
        sys.exit(1)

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

    print()
    print(f"{certos} de {len(casos)} casos certos.")
    sys.exit(0)
