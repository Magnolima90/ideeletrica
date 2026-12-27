<div align="center">

# ⚡ IDE'ELETRICA

### Instalações elétricas, automação e segurança em Fortaleza-CE

![IDE'ELETRICA — eletricista em quadro elétrico](img/hero-manga.webp)

[![Site no ar](https://img.shields.io/badge/🌐_Site-ideeletrica.pages.dev-D4AF37?style=for-the-badge&labelColor=0B0B0B)](https://ideeletrica.pages.dev/)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-(85)_99200--2980-25D366?style=for-the-badge&labelColor=0B0B0B)](https://wa.me/5585992002980)
[![Instagram](https://img.shields.io/badge/Instagram-@ideeletrica-E1306C?style=for-the-badge&labelColor=0B0B0B)](https://www.instagram.com/ideeletrica/)

</div>

Site institucional premium da **IDE'ELETRICA** (Fortaleza-CE), em preto e dourado: instalações elétricas residenciais, comerciais e prediais, eletrotécnica, automação, câmeras CFTV, interfones, painéis elétricos e SDAI — com orçamento direto pelo WhatsApp.

## ✨ Destaques

- **Hero cinematográfico** com foto própria da marca (logo na manga) e ajuste fino para celular
- **4 categorias / 17 serviços** em cards, com páginas dedicadas por categoria
- **Portfólio com filtros e lightbox** — fotos reais de trabalhos executados do [@ideeletrica](https://www.instagram.com/ideeletrica/) tratadas (cor, contraste, nitidez); imagens ilustrativas identificadas no texto alternativo
- **Formulário inteligente** que monta a mensagem e abre a conversa no WhatsApp do cliente
- **Botões flutuantes** de WhatsApp e Instagram + barra mobile Ligar/WhatsApp
- **FAQ** com schema, acessibilidade (foco visível, toque ≥ 44px, `prefers-reduced-motion`) e performance (WebP responsivo, preload do hero, lazy loading)

## 🛠️ Serviços

| Categoria | Página | Inclui |
|---|---|---|
| 🔌 Instalações elétricas | [servicos/instalacoes-eletricas.html](servicos/instalacoes-eletricas.html) | Residencial, comercial, predial, painéis e padrões |
| 🏠 Automação e tecnologia | [servicos/automacao-e-tecnologia.html](servicos/automacao-e-tecnologia.html) | Automação e iluminação inteligente |
| 📷 Segurança eletrônica | [servicos/seguranca-eletronica.html](servicos/seguranca-eletronica.html) | Câmeras CFTV, interfones e controle de acesso |
| 🚨 SDAI | [servicos/sdai.html](servicos/sdai.html) | Detecção e alarme de incêndio |

## 🧰 Tecnologias

HTML, CSS e JavaScript puros — sem framework e sem build. Hospedado na **Cloudflare Pages** (HTTPS automático, CDN global e headers de segurança via [`_headers`](_headers)).

## 📁 Estrutura

```
ideeletrica/
├── index.html                  # página inicial
├── 404.html                    # página de erro personalizada
├── privacidade.html            # política de privacidade
├── servicos/                   # 4 páginas de categoria (SEO local)
│   ├── instalacoes-eletricas.html
│   ├── automacao-e-tecnologia.html
│   ├── seguranca-eletronica.html
│   └── sdai.html
├── assets/
│   ├── site.css                # estilos (preto #0B0B0B · dourado #D4AF37)
│   └── site.js                 # menu, filtros, lightbox, formulário → WhatsApp
├── img/                        # imagens WebP otimizadas (desktop + mobile)
├── _headers                    # segurança e cache (Cloudflare Pages)
├── robots.txt
└── sitemap.xml
```

## 🚀 Como publicar (Cloudflare Pages)

O projeto Pages `ideeletrica` é atualizado por **upload direto de ZIP** (ainda sem vínculo Git):

1. Gere o ZIP só com os arquivos do site (sem `README.md`, `.gitignore`, `.editorconfig` e `.vscode/`).
2. No painel Cloudflare: **Workers & Pages → ideeletrica → Create deployment**.
3. Envie o ZIP com ambiente **Produção** e clique em **Salvar e implantar**.
4. Confira em https://ideeletrica.pages.dev/

> ⚠️ A cada publicação, suba a versão de cache `?v=` de `site.css`/`site.js` em todos os HTML — e, ao trocar uma imagem, use um **nome de arquivo novo** (o cache de `/img/` é de 1 ano).

## 🔎 SEO

- Titles/descriptions únicos, canonical, Open Graph e Twitter Cards em todas as páginas
- Schema LocalBusiness/FAQ, `sitemap.xml` e `robots.txt`
- **Google Search Console:** propriedade `https://ideeletrica.pages.dev/` verificada por tag HTML no `index.html` (**não remover**) e sitemap enviado em 27/12/2026

## 📌 Pendências do cliente

Dados a confirmar com o Girleuson antes de publicar qualquer um deles — nada é inventado no site:

- [ ] Logo oficial, CNPJ, responsável técnico/registro e garantia
- [ ] Endereço, horários e área atendida (para o Perfil da Empresa no Google)
- [ ] Fotos reais de câmeras/interfones e depoimentos autorizados
- [ ] Domínio próprio `.com.br`

---

<div align="center">

**IDE'ELETRICA** · Fortaleza-CE · [WhatsApp (85) 99200-2980](https://wa.me/5585992002980) · [@ideeletrica](https://www.instagram.com/ideeletrica/)

Site desenvolvido por [Magno Lima Moura](https://github.com/Magnolima90)

</div>
