# RotaJusta — site oficial

Site estático do aplicativo RotaJusta, desenvolvido por EH Tech.

URL: https://dagg3r0011.github.io/rotajusta/
Suporte: eh.tech026@gmail.com

# Site RotaJusta

Site estático oficial (em preparação) do aplicativo Android RotaJusta — taxímetro
offline para motoristas. Sem analytics, rastreadores, cookies, formulários ou
dependências externas (sem CDN e sem fontes remotas). Nada foi publicado e
nenhuma hospedagem ou domínio foi contratado.

## Estrutura

```
site/
├── index.html                  Página inicial
├── recursos.html               Recursos completos
├── perguntas-frequentes.html   FAQ (details/summary, sem JavaScript)
├── suporte.html                Contato e teste fechado (sem formulário)
├── privacidade.html            Política de privacidade
├── termos.html                 Termos de uso
├── 404.html                    Página de erro
├── robots.txt                  (sitemap pendente de domínio)
├── sitemap.xml                 (domínio pendente: SEU-DOMINIO-AQUI)
├── site.webmanifest
├── assets/
│   ├── css/styles.css          Estilos (responsivo, foco visível, reduced-motion)
│   ├── js/config.js            CONFIGURAÇÃO CENTRAL (e-mail, Play, domínio)
│   ├── js/main.js              Aplica a configuração; menu móvel
│   └── img/                    Logo/favicon SVG, telas WebP+PNG, og-image.png
└── entrega/                    ZIP e prévias (não publicar esta pasta)
    ├── rotajusta-site.zip
    ├── previa-desktop.png
    └── previa-celular.png
```

As imagens de tela são recortes das renderizações fiéis da versão 1.2.9
(pasta `../loja/`, dados fictícios, sem dados pessoais): tela inicial com
seta/distância do destino, corrida e destino marcado no mapa.

Conteúdo sincronizado com a 1.2.9 em 14/12/2026: despertador de corridas
agendadas, botão flutuante ativado por padrão condicionado à permissão de
sobreposição (desativável, oculta com o app aberto), configurações em
submenus com busca e ajuda "?", folha inferior que não fecha ao rolar,
destino com seta/distância e política consistente com
`../documentos/01-politica-privacidade.md` (viés do Photon arredondado a
~100 m; ponto marcado enviado a ~1 m na geocodificação reversa).

A atualização automática do mapa somente no Wi-Fi **ativada por padrão**
(instalação nova e preferência indefinida em atualização; desativação
explícita preservada; máx. a cada 30 dias; sem dados móveis) foi
implementada na 1.2.9. Validar no aparelho antes de publicar o site e a
política.

## Abrir localmente

Opção simples: abrir `index.html` no navegador (duplo clique). Os links são
relativos e funcionam via `file://`.

Opção recomendada (servidor local, igual à hospedagem):

```bash
cd site
python3 -m http.server 8000
# abrir http://localhost:8000
```

## Configuração pendente (decisões de Eduardo)

Editar **`assets/js/config.js`** — um único arquivo:

| Campo | Uso |
|---|---|
| `supportEmail` | E-mail oficial de suporte. Vazio = botão "em definição", sem link quebrado. Preenchido = botão vira `mailto:` e o texto da página de suporte mostra o endereço. |
| `playStoreUrl` | URL oficial da Google Play. Vazio = "Em breve na Google Play" (texto, sem selo/link falso). Preenchido = botões viram link "Baixar na Google Play". |
| `baseUrl` | Domínio definitivo (registro; ver também sitemap/robots abaixo). |
| `controllerName` / `effectiveDate` | Registro para os documentos legais. |

Além do `config.js`, ao definir domínio/e-mail/controlador, atualizar:

1. `sitemap.xml`: substituir `https://SEU-DOMINIO-AQUI` pelo domínio real.
2. `robots.txt`: descomentar a linha `Sitemap:` com o domínio real.
3. Cada página HTML: adicionar no `<head>` a URL canônica absoluta e
   `og:url` (há um comentário `PENDENTE` marcando o local) e, se quiser,
   tornar `og:image` absoluta.
4. `privacidade.html` e `termos.html`: substituir os marcadores
   `[PENDENTE: ...]` (controlador, e-mail, URL da política, vigência) pelos
   dados reais e remover o aviso de "versão de preparação". A URL pública de
   `privacidade.html` é a que deve ser informada na Google Play Console.
5. Regerar o ZIP (abaixo) após qualquer alteração.

Exemplo de substituição em massa do domínio (Linux/macOS):

```bash
grep -rl "SEU-DOMINIO-AQUI" . | xargs sed -i "s|https://SEU-DOMINIO-AQUI|https://www.seudominio.com.br|g"
```

## Publicar depois (opções, sem contratar nada agora)

O site é só arquivos estáticos; qualquer opção abaixo serve. Publicar =
enviar o conteúdo da pasta `site/` **exceto** `entrega/` e este `README.md`
(podem ir, mas não são necessários).

### GitHub Pages
- Prós: gratuito, HTTPS automático, versionamento junto.
- Contras: repositório precisa ser público no plano gratuito; domínio
  personalizado exige configurar DNS.
- Passos: criar repositório → enviar os arquivos → Settings → Pages →
  branch principal, pasta raiz → (opcional) Custom domain + DNS.

### Cloudflare Pages
- Prós: gratuito, HTTPS, CDN rápida, domínio personalizado simples se o DNS
  estiver na Cloudflare.
- Contras: exige conta Cloudflare; painel mais amplo que o necessário.
- Passos: conta → Workers & Pages → Create → Pages → Upload assets (ZIP ou
  pasta) ou conectar repositório Git → deploy → Custom domains.

### Netlify
- Prós: gratuito para este porte, deploy por arrastar a pasta, HTTPS automático.
- Contras: limites de banda/build do plano gratuito; domínio personalizado
  exige DNS.
- Passos: conta → Add new site → Deploy manually → arrastar a pasta →
  Domain settings para domínio próprio.

### Hospedagem compartilhada tradicional
- Prós: controle total, e-mail no mesmo domínio costuma vir junto.
- Contras: custo mensal, painel e FTP/cPanel mais trabalhosos, HTTPS depende
  do provedor.
- Passos: contratar hospedagem + domínio → enviar arquivos para `public_html`
  via gerenciador/FTP → ativar certificado SSL → testar.

Domínio: registrar em registrador de preferência (ex.: Registro.br para
`.com.br`). Não registrar nem contratar nada sem decisão de Eduardo.

Checklist de publicação: preencher `config.js`; atualizar sitemap/robots/
canônicas; finalizar política e termos; testar todas as páginas e o 404;
conferir HTTPS; informar a URL da política na Play Console; só então
preencher `playStoreUrl` quando a ficha estiver pública.

## Regerar o ZIP

```bash
cd site
zip -r entrega/rotajusta-site.zip . -x "entrega/*"
```

## Acessibilidade e desempenho

HTML semântico, link "pular para o conteúdo", foco visível, navegação por
teclado, textos alternativos, contraste AA nos textos principais,
`prefers-reduced-motion`, imagens WebP com fallback PNG e `loading="lazy"`
fora da dobra. Peso total do site (sem `entrega/`): cerca de 0,4 MB.
