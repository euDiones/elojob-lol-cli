const prompt = require("prompt-sync")()
const fs = require("fs")
const path = require("path")

const servicos = []

recuperaDados()

do {
    console.clear()
    console.log("Elo Job LoL - Tabela de Serviços")
    console.log("-".repeat(35))
    console.log("1. Inclusão de Serviço")
    console.log("2. Listagem de Serviços")
    console.log("3. Pesquisa por Elo")
    console.log("4. Tabela de Preços Web")
    console.log("5. Resumo / Estatísticas")
    console.log("6. Alteração de Serviço")
    console.log("7. Exclusão de Serviço")
    console.log("8. Finalizar")
    const opcao = Number(prompt("Opção: "))

    if (opcao == 1) {
        incluir()
    } else if (opcao == 2) {
        listar()
    } else if (opcao == 3) {
        pesquisar()
    } else if (opcao == 4) {
        paginaWeb()
    } else if (opcao == 5) {
        resumo()
    } else if (opcao == 6) {
        alterar()
    } else if (opcao == 7) {
        excluir()
    } else if (opcao == 8) {
        break
    }
    prompt("\nPressione Enter para continuar...")
} while (true)

gravaDados()

function incluir() {
    console.clear()
    console.log("Inclusão de Serviço de Elo Job")
    console.log("-".repeat(35))

    const produto = prompt("Nome do Serviço...: ")
    const elo = prompt("Elo (Bronze-Diamante): ")
    const divisao = prompt("Divisão (IV a I)...: ")
    const preco = Number(prompt("Preço R$...........: "))
    const tempoEstimado = prompt("Tempo Estimado.....: ")
    const foto = prompt("Link da Imagem.....: ")

    servicos.push({ produto, elo, divisao, preco, tempoEstimado, foto })
    console.log("\nOk! Serviço cadastrado com sucesso.")
}

function listar() {
    console.clear()
    console.log("Listagem de Serviços de Elo Job")
    console.log("-".repeat(35))

    console.log("\nNº Serviço/Produto.............: Elo.......: Divisão.: Preço R$: Tempo Est.: Imagem:")
    console.log("-".repeat(105))

    let num = 0
    for (const s of servicos) {
        num++
        const n = String(num).padStart(2)
        const prod = s.produto.padEnd(28)
        const eloNome = s.elo.padEnd(10)
        const div = s.divisao.padEnd(8)
        const valor = s.preco.toFixed(2).padStart(9)
        const tempo = s.tempoEstimado.padEnd(10)
        console.log(`${n} ${prod} ${eloNome} ${div} ${valor} ${tempo} ${s.foto}`)
    }
    console.log("-".repeat(105))
}

function pesquisar() {
    console.clear()
    console.log("Pesquisa de Serviços por Elo")
    console.log("=".repeat(40))

    const pesquisa = prompt("Informe o Elo (ex: Bronze, Prata, Ouro, Platina, Diamante): ")

    console.log("\nServiço/Produto.............: Divisão.: Preço R$: Tempo Est.: Imagem:")
    console.log("-".repeat(90))

    let contador = 0

    for (const s of servicos) {
        if (pesquisa.toUpperCase() == s.elo.toUpperCase()) {
            contador++
            const prod = s.produto.padEnd(28)
            const div = s.divisao.padEnd(8)
            const valor = s.preco.toFixed(2).padStart(9)
            const tempo = s.tempoEstimado.padEnd(10)

            console.log(`${prod} ${div} ${valor} ${tempo} ${s.foto}`)
        }
    }

    if (contador == 0) {
        console.log(`* Não há serviços cadastrados para o Elo: ${pesquisa}`)
    }

    console.log("-".repeat(90))
}

function paginaWeb() {
    console.clear()
    console.log("Página Web de Serviços Elo Job")
    console.log("=".repeat(40))

    let conteudo = `<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Tabela de Preços - Elo Job LoL</title>
    <style>
        body { font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; margin: 30px; background-color: #0b0e14; color: #e1e6eb; }
        h1 { color: #c8aa6e; text-align: center; margin-bottom: 25px; text-transform: uppercase; letter-spacing: 1.5px; }
        table { width: 100%; border-collapse: collapse; background-color: #121721; box-shadow: 0 4px 15px rgba(0, 0, 0, 0.6); border-radius: 8px; overflow: hidden; }
        th, td { padding: 14px; border-bottom: 1px solid #1e2837; vertical-align: middle; }
        th { background-color: #1a2230; color: #c8aa6e; text-align: left; text-transform: uppercase; font-size: 13px; letter-spacing: 1px; }
        tr:hover { background-color: #1a2332; }
        .centro { text-align: center; }
        .preco { color: #00ff9d; font-weight: bold; }
        img { width: 55px; height: 55px; object-fit: contain; border-radius: 4px; }
    </style>
</head>
<body>
    <h1>Tabela de Elo Job: Bronze IV ao Diamante IV</h1>
    <table>
        <thead>
            <tr>
                <th class="centro">Emblema</th>
                <th>Serviço</th>
                <th>Elo</th>
                <th class="centro">Divisão</th>
                <th class="centro">Preço R$</th>
                <th>Tempo Estimado</th>
            </tr>
        </thead>
        <tbody>`

    for (const s of servicos) {
        conteudo += `
            <tr>
                <td class="centro"><img src="${s.foto}" alt="${s.elo}"></td>
                <td>${s.produto}</td>
                <td>${s.elo}</td>
                <td class="centro">${s.divisao}</td>
                <td class="centro preco">R$ ${s.preco.toFixed(2)}</td>
                <td>${s.tempoEstimado}</td>
            </tr>`
    }

    conteudo += `
        </tbody>
    </table>
</body>
</html>`

    fs.writeFileSync("elojob.html", conteudo)
    const caminhoAbsoluto = path.resolve("elojob.html")
    const url = "file:///" + caminhoAbsoluto.replace(/\\/g, "/")

    console.log(`Página gerada com sucesso!\nAcesse: ${url}`)
}

function resumo() {
    console.clear()
    console.log("Resumo e Estatísticas de Serviços")
    console.log("=".repeat(45))

    const numServicos = servicos.length

    if (numServicos == 0) {
        console.log("Nenhum serviço cadastrado no momento.")
        console.log("=".repeat(45))
        return
    }

    let soma = 0
    let bronze = 0
    let prata = 0
    let ouro = 0
    let platina = 0
    let diamante = 0

    for (const s of servicos) {
        soma += s.preco
        const elo = s.elo.toUpperCase()

        if (elo == "BRONZE") {
            bronze++
        } else if (elo == "PRATA") {
            prata++
        } else if (elo == "OURO") {
            ouro++
        } else if (elo == "PLATINA") {
            platina++
        } else if (elo == "DIAMANTE") {
            diamante++
        }
    }

    const medio = soma / numServicos
    const outros = numServicos - bronze - prata - ouro - platina - diamante

    console.log(`Nº Total de Serviços: ${numServicos}`)
    console.log(`Preço Médio R$......: ${medio.toFixed(2)}`)
    console.log("-".repeat(45))
    console.log(`Serviços Bronze.....: ${bronze}`)
    console.log(`Serviços Prata......: ${prata}`)
    console.log(`Serviços Ouro.......: ${ouro}`)
    console.log(`Serviços Platina....: ${platina}`)
    console.log(`Serviços Diamante...: ${diamante}`)
    console.log(`Outros Elos.........: ${outros}`)
    console.log("=".repeat(45))
}

function alterar() {
    listar()

    console.log("\nAlteração de Serviço")
    console.log("=".repeat(40))

    const num = Number(prompt("Informe o nº do Serviço (0 => sair): "))

    if (num == 0 || num > servicos.length) {
        console.log("Nenhum serviço alterado.")
        return
    }

    const s = servicos[num - 1]

    console.log(`Serviço.......: ${s.produto}`)
    console.log(`Elo...........: ${s.elo}`)
    console.log(`Divisão.......: ${s.divisao}`)
    console.log(`Preço R$......: ${s.preco.toFixed(2)}`)
    console.log(`Tempo Estimado: ${s.tempoEstimado}`)
    console.log(`Link Imagem...: ${s.foto}`)

    console.log("\nInforme os novos dados ou [Enter] para manter:")

    const novoProduto = prompt("Serviço.......: ") || s.produto
    const novoElo = prompt("Elo...........: ") || s.elo
    const novaDivisao = prompt("Divisão.......: ") || s.divisao
    const novoPreco = Number(prompt("Preço R$......: ")) || s.preco
    const novoTempo = prompt("Tempo Estimado: ") || s.tempoEstimado
    const novaFoto = prompt("Link Imagem...: ") || s.foto

    servicos[num - 1] = {
        produto: novoProduto,
        elo: novoElo,
        divisao: novaDivisao,
        preco: novoPreco,
        tempoEstimado: novoTempo,
        foto: novaFoto
    }

    console.log("\nOk! Serviço alterado com sucesso.")
}

function excluir() {
    listar()

    console.log("\nExclusão de Serviço")
    console.log("=".repeat(40))

    const num = Number(prompt("Informe o nº do Serviço (0 => sair): "))

    if (num == 0 || num > servicos.length) {
        console.log("Nenhum serviço excluído.")
        return
    }

    const s = servicos[num - 1]

    console.log(`Serviço.......: ${s.produto}`)
    console.log(`Elo...........: ${s.elo}`)
    console.log(`Divisão.......: ${s.divisao}`)
    console.log(`Preço R$......: ${s.preco.toFixed(2)}`)
    console.log(`Tempo Estimado: ${s.tempoEstimado}`)
    console.log(`Link Imagem...: ${s.foto}`)
    console.log()

    const confirma = prompt("Confirma a exclusão (S/N): ")

    if (confirma.toUpperCase() == "S") {
        servicos.splice(num - 1, 1)
        console.log("\nOk! Serviço excluído com sucesso.")
    } else {
        console.log("\nOperação cancelada. O serviço NÃO foi excluído.")
    }
}

function gravaDados() {
    const dados = []

    for (const s of servicos) {
        dados.push(`${s.produto};${s.elo};${s.divisao};${s.preco};${s.tempoEstimado};${s.foto}`)
    }

    fs.writeFileSync("elojob.txt", dados.join("\n"))
    console.log("\nOk! Dados gravados em 'elojob.txt'.")
}

function recuperaDados() {
    if (fs.existsSync("elojob.txt")) {
        const conteudo = fs.readFileSync("elojob.txt", "utf-8").trim()
        if (conteudo.length === 0) return

        const linhas = conteudo.split("\n")

        for (const linha of linhas) {
            const partes = linha.split(";")
            if (partes.length >= 6) {
                servicos.push({
                    produto: partes[0],
                    elo: partes[1],
                    divisao: partes[2],
                    preco: Number(partes[3]),
                    tempoEstimado: partes[4],
                    foto: partes[5]
                })
            }
        }
    }
}