# GYM CONNECT — revisão do site institucional
**27/12/2026 · Versão otimizada (cópia independente do ZIP original)**

## Como executar
1. Extraia o ZIP.
2. Abra a pasta `site` no VS Code. A página principal é `index.html`.
3. Para testar como servidor local, use a extensão Live Server ou execute `python -m http.server 8000` dentro da pasta e acesse `http://localhost:8000`.
4. Para publicar, substitua os arquivos do site estático somente após a homologação. Não substitua o back-end nem a aplicação de gestão. O site não exige build, npm install ou mudança de framework.

## Estrutura
- `index.html`: conteúdo da página institucional; seções identificadas por comentários e IDs.
- `termos.html` e `politica.html`: páginas legais; texto original preservado.
- `assets/css/preloader.css`: animação original da marca, com duração breve e responsiva.
- `assets/css/base.css`: cores, fontes, reset, container, foco de teclado.
- `assets/css/layout.css`: botões, cabeçalho, menu responsivo e rodapé.
- `assets/css/home.css`: hero, problemas, funcionalidades, painéis demonstrativos, parceiros, acesso, benefícios e CTA.
- `assets/css/interactive.css`: formulário/modal, WhatsApp e depoimentos.
- `assets/css/termos.css`: índice e conteúdo das páginas legais.
- `assets/js/preloader.js`: apresentação, espera do hero e liberação de contingência.
- `assets/js/navigation.js`: navegação, menu e estado do cabeçalho.
- `assets/js/demo.js`: modal, validação e link do WhatsApp.
- `assets/js/testimonials.js`: carrossel.
- `assets/img/`: imagens WebP.
- `tests/`: verificações reproduzíveis de estrutura e comportamento isolado do formulário.

## Mudanças realizadas
- Mantidos o tema preto/verde (#6DE838), logotipo, imagens originais convertidas, textos das seções e destinos existentes da aplicação.
- Restaurado o preloader original com as duas setas verdes sobre fundo preto, barra e nome da marca. O tempo estético mínimo é de 650 ms após os primeiros frames; após esse período ele encerra quando o HTML e a imagem da primeira tela estiverem prontos. O limite de contingência é 2,5 s, seguido da transição breve de saída. Em redução de movimento não existe espera estética; Tab/Escape também liberam a página. Sem JavaScript, o preloader fica oculto. A barra de checkpoints desativada não foi restaurada.
- Reduzidas dependências entre páginas e removidos estilos inline. CSS separado por responsabilidade; ajustes de responsividade próximos aos componentes. Sem novos frameworks.
- CTA de demonstração funciona em telas pequenas; a arte ampla vira texto legível no celular, com os mesmos botões. No desktop, botões ficam abaixo da arte para não encobri-la.
- Layout com grades flexíveis, tamanhos fluidos, área de toque maior e menu que fecha via Escape. Dialogs usam o elemento nativo, com foco e proteção do conteúdo ao fundo.
- Formulário continua usando o número comercial já cadastrado, com validação local e URL codificada. O usuário precisa confirmar o envio no WhatsApp; não há captura em banco de dados nem disparo automático. CTA tem link de contingência sem JavaScript.
- Carrossel começa manualmente e oferece reprodução opcional; interrompe a rotação fora da tela, durante foco/interação e respeita a preferência por redução de movimento.
- Imagens principais transformadas em WebP. Hero tem versão leve para celular; imagens fora da primeira tela usam lazy loading e dimensões reais. Os PNGs originais permanecem no ZIP de origem, inclusive o arquivo 1.png sem referências.
- Links anteriormente vazios/ancorados em # foram corrigidos para destinos internos ou telefone; link de acesso aponta para a URL de login já presente no original. Não foi criada uma rota de cadastro não confirmada.

## Resultado medido
- Imagens referenciadas na versão anterior: 5.125.062 bytes.
- Imagens entregues, incluindo variante mobile: 404.890 bytes.
- Redução de aproximadamente 92,1% nos bytes armazenados desse conjunto de imagens. Isso não é uma medição de velocidade da página ou do Lighthouse.
- Validação estática de links internos, referências a CSS/JS/imagens, IDs duplicados, atributos de acessibilidade básicos e sintaxe JavaScript: aprovada.
- Testes isolados da lógica do formulário (abertura/fechamento, rejeição de dados inválidos, máscara e mensagem codificada): 3 aprovados. Sem envio real de mensagens.
- Testes isolados do preloader: 6 aprovados (cache, mobile, limite de espera, erro de imagem, redução de movimento e teclado).
- Texto principal das páginas legais comparado com o original: idêntico.

## Repetir verificações
Execute dentro da pasta `site` (Python 3 e Node.js instalados):
```sh
python tests/check_site.py
node --test tests/*.test.cjs
```

## Homologação antes de produção
O executável de navegador disponível no ambiente desta revisão não pôde ser iniciado. Não foi possível concluir teste de renderização real, medidas Lighthouse ou homologação ponta a ponta. As verificações acima não representam certificação WCAG.
- [ ] Testar preloader em cache, rede lenta, falha de imagem, navegação por teclado e preferência de movimento reduzido.
- [ ] Testar 320, 375, 390, 768, 1024, 1440 px e zoom de 200%, sem rolagem horizontal indevida.
- [ ] Em celular físico, conferir hero, menu, CTA, detalhes, carrossel, rodapé.
- [ ] Testar teclado (Tab, Shift+Tab, Escape), foco e leitura de tela.
- [ ] Testar formulário válido e inválido; confirmar o recebimento real no WhatsApp com os próprios dados de teste.
- [ ] Verificar a jornada de login/cadastro; a URL específica de criação de conta não foi confirmada.
- [ ] Verificar se os depoimentos são autênticos e autorizados para publicação.
- [ ] Executar Lighthouse/PageSpeed Insights na versão hospedada. Google Fonts permanece uma dependência externa.
- [ ] Confirmar textos legais e política comercial com os responsáveis antes de publicar.

## Referências técnicas consultadas
- web.dev — Responsive web design basics: https://web.dev/articles/responsive-web-design-basics
- web.dev — Responsive images: https://web.dev/learn/design/responsive-images
- web.dev — Images: https://web.dev/learn/html/images
- W3C WAI — WCAG 2.2, Reflow: https://www.w3.org/WAI/WCAG22/Understanding/reflow
- W3C WAI — No Keyboard Trap: https://www.w3.org/WAI/WCAG21/Understanding/no-keyboard-trap
