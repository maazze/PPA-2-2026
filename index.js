import express from 'express';

const host = '0.0.0.0';
const porta = 3001;

const app = express();
let listaInscritos = [];

app.use(express.urlencoded({ extended: true }));

const estiloBase = `
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;700&family=EB+Garamond&display=swap');

        body {
            margin: 0;
            min-height: 100vh;
            background: linear-gradient(135deg, #0a0a0a 0%, #1a0000 50%, #2d0000 100%);
            color: #f0e6d3;
            font-family: 'EB Garamond', serif;
        }

        h1, h2, h3, legend {
            font-family: 'Cinzel', serif;
            color: #c0392b;
            text-shadow: 0 0 10px rgba(192, 57, 43, 0.5);
        }

        .container {
            max-width: 700px;
        }

        .card-targaryen {
            background: rgba(255,255,255,0.04);
            border: 1px solid rgba(192, 57, 43, 0.4);
            border-radius: 8px;
            padding: 2rem;
        }

        .form-control, .form-select {
            background-color: #1a0000 !important;
            color: #f0e6d3 !important;
            border: 1px solid rgba(192, 57, 43, 0.5) !important;
        }

        .form-control:focus, .form-select:focus {
            box-shadow: 0 0 0 0.2rem rgba(192, 57, 43, 0.4) !important;
        }

        .form-control::placeholder {
            color: #888 !important;
        }

        .form-select option {
            background-color: #1a0000;
        }

        .btn-targaryen {
            background-color: transparent;
            border: 1px solid #c0392b;
            color: #c0392b;
            font-family: 'Cinzel', serif;
            letter-spacing: 1px;
            width: 100%;
            padding: 0.6rem;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.3s;
        }

        .btn-targaryen:hover {
            background-color: rgba(192, 57, 43, 0.15);
            color: #f0e6d3;
        }

        .label-form {
            color: #c9a96e;
            margin-bottom: 4px;
            display: block;
        }

        .table {
            color: #f0e6d3 !important;
            --bs-table-bg: transparent;
        }

        .table thead th {
            border-color: rgba(192, 57, 43, 0.5) !important;
            color: #c0392b;
            font-family: 'Cinzel', serif;
        }

        .table td, .table th {
            border-color: rgba(255,255,255,0.08) !important;
            color: #ffffff
        }

        .table-striped tbody tr:nth-of-type(odd) {
            background-color: rgba(192, 57, 43, 0.07) !important;
        }

        .table-hover tbody tr:hover {
            background-color: rgba(192, 57, 43, 0.15) !important;
            color: #f0e6d3 !important;
        }

        .sigil {
            text-align: center;
            font-size: 3rem;
            margin-bottom: 0.5rem;
        }

        .subtitle {
            text-align: center;
            color: #c9a96e;
            font-style: italic;
            margin-bottom: 1.5rem;
        }

        .form-control:focus {
            background-color: #1a0000 !important;
        }
    </style>
`;

const head = (titulo) => `
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>${titulo}</title>
        <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
        ${estiloBase}
    </head>
    <body>
`;

const foot = `
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
    </body>
    </html>
`;

app.get('/', (req, res) => {
    res.redirect('/inscricao');
});

app.get('/inscricao', (req, res) => {
    res.write(`
        ${head("Targaryen's Book Club - Inscrição")}
        <div class="container mt-5">
            <div class="sigil">⋆༺𓆩🗡𓆪༻⋆</div>
            <h1 class="text-center">Targaryen's Book Club</h1>
            <p class="subtitle">"Quem lê vive mil vidas antes de morrer. Quem não lê, vive apenas uma." - George R.R. Martin</p>

            <div class="card-targaryen">
                <form method="POST" action="/inscricao" class="row gy-3">
                    <legend><h3 style="color: #ffffff;">Formulário de Inscrição</h3></legend>

            <div class="col-12">
                <label class="label-form" for="nome">Nome completo</label>
                <input type="text" class="form-control" id="nome" name="nome">
            </div>

            <div class="col-12">
                <label class="label-form" for="twitter">Username do Twitter</label>
                <input type="text" class="form-control" id="twitter" name="twitter">
            </div>

            <div class="col-12">
                <label class="label-form" for="genero">Gênero literário favorito</label>
                <select class="form-select" id="genero" name="genero">
                    <option selected disabled>Selecione um gênero</option>
                    <option value="Fantasia">Fantasia</option>
                    <option value="Ficção Científica">Ficção Científica</option>
                    <option value="Romance">Romance</option>
                    <option value="Terror">Terror</option>
                    <option value="Mistério">Mistério</option>
                    <option value="Não-ficção">Não-ficção</option>
                    <option value="Clássicos">Clássicos</option>
                </select>
            </div>

            <div class="col-12">
                <label class="label-form" for="frequencia">Frequência de leitura</label>
                <select class="form-select" id="frequencia" name="frequencia">
                    <option selected disabled>Quantos livros você lê por mês?</option>
                    <option value="Menos de 1">Menos de 1</option>
                    <option value="1 a 2">1 a 2</option>
                    <option value="3 a 5">3 a 5</option>
                    <option value="Mais de 5">Mais de 5</option>
                </select>
            </div>

            <div class="col-12 mt-4">
                <button type="submit" class="btn-targaryen">Fire & Blood ⚔️</button>
            </div>
                </form>
            </div>
        </div>
        ${foot}
    `);
    res.end();
});

app.post('/inscricao', (req, res) => {
    const { nome, twitter, genero, frequencia } = req.body;

    listaInscritos.push({ nome, twitter, genero, frequencia });

    res.redirect('/membros');
});

app.get('/membros', (req, res) => {
    res.write(`
        ${head("Targaryen's Book Club - Membros")}
        <div class="container mt-5">
            <div class="sigil">⋆༺𓆩🗡𓆪༻⋆</div>
            <h1 class="text-center">Membros do Clube</h1>
            <p class="subtitle">Os que juraram lealdade às páginas</p>

            <div class="card-targaryen">
            <table class="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>#</th>
                        <th>Nome</th>
                        <th>Twitter</th>
                        <th>Gênero</th>
                        <th>Leituras/mês</th>
                    </tr>
                </thead>
                    <tbody>
    `);

    for (let i = 0; i < listaInscritos.length; i++) {
        const m = listaInscritos[i];
        res.write(`
            <tr>
                <td>${i + 1}</td>
                <td>${m.nome}</td>
                <td>${m.twitter}</td>
                <td>${m.genero}</td>
                <td>${m.frequencia}</td>
            </tr>
        `);
    }

    res.write(`
    </tbody>
        </table>
            <a href="/inscricao" class="btn-targaryen mt-3 d-block text-center text-decoration-none">Nova Inscrição ⚔️</a>
        </div>
        </div>
        ${foot}
    `);
    res.end();
});

app.listen(porta, host, () => {
    console.log(`Servidor rodando em http://${host}:${porta}`);
});