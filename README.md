# Marco

Landing page do Marco, startup de aplicativos para construção civil, e página do Metria, com instruções de uso e demonstração interativa de medição e sincronização.

## Rodar localmente

Na raiz do projeto, use Python 3.8 ou superior para gerar e servir o site.

```sh
python3 scripts/build.py
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Abra [a página inicial](http://127.0.0.1:8000/) ou [a demonstração do Metria](http://127.0.0.1:8000/Metria.html#demo). Depois de editar os arquivos em `src/`, execute o build novamente e atualize o navegador.

## Onde editar

| Caminho | Conteúdo |
| --- | --- |
| `src/index.html` | Página inicial da startup |
| `src/metria.html` | Página do Metria |
| `src/components/` | Cabeçalho com navegação, rodapé e ícones |
| `src/sections/` | Conteúdo de cada seção, incluindo a demonstração |
| `src/assets/css/base.css` | Estilos e navegação compartilhados |
| `src/assets/css/marco.css` | Identidade institucional do Marco, com cor base `#037580` |
| `src/assets/css/sections.css` | Layout da página e da demonstração do Metria |
| `src/assets/js/` | Cálculo da medição, fila simulada e indicação da seção atual |
| `src/assets/img/` | Logotipos do Marco e do Metria |

O build reúne os fragmentos HTML e copia os recursos para `dist/`. A página inicial fica em `dist/index.html` e o produto continua no endereço `Metria.html`.

## Publicar no GitHub Pages

1. No repositório de destino, abra **Settings → Pages → Build and deployment** e selecione **GitHub Actions** em **Source**.
2. Envie os arquivos do projeto para a branch `main`, incluindo `.github/workflows/pages.yml`. Se os arquivos já estiverem no GitHub, abra **Actions → Publicar Metria no GitHub Pages → Run workflow** e selecione `main`.
3. Ao término da execução, abra a URL indicada no ambiente **github-pages**. Cada novo push em `main` atualiza o site.

O workflow gera e publica apenas a pasta `dist/`. Os caminhos relativos permitem hospedar a página tanto na raiz de um domínio quanto no subdiretório de um repositório. [Documentação do GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
