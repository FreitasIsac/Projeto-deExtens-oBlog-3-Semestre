# TrilhaTech — Blog inclusivo sobre Tecnologia

## Visão geral

`TrilhaTech` é um site estático para introdução à tecnologia, focado em pessoas que têm dificuldade de acesso ou receio de entrar na área de TI. O conteúdo é orientado a iniciantes e apresenta:

- Informação de mercado e motivação para escolher TI;
- Explicação das principais áreas (web, mobile, dados, UX, suporte, IA);
- Roteiro passo a passo para começar do zero;
- Conteúdo sobre inclusão social e acessibilidade;
- Dicas práticas, depoimentos, FAQ e canais de contato;

O site prioriza clareza, linguagem acessível e navegação simples — pode ser aberto localmente ou servido por qualquer servidor estático.

## Estrutura do site (análise do `index.html`)

O `index.html` revela as seções principais do site, listadas abaixo na ordem em que aparecem:

- `hero`: Mensagem principal com chamada para ação — apresenta o slogan "Aprender Tecnologia é para todo mundo" e botões para começar.
- `por-que-ti`: Blocos de dados e estatísticas sobre mercado de trabalho em TI (vagas, salários, empregabilidade).
- `areas`: Cards com as áreas da tecnologia (Desenvolvimento Web, Análise de Dados, UX/UI, Suporte Técnico, IA, Mobile).
- `como-comecar`: Roteiro passo a passo para iniciantes (descobrir interesse, lógica, linguagem, projetos, comunidade).
- `inclusao-social`: Informação e recursos para quem tem baixa renda ou deficiência (programas, cursos e adaptações).
- `dicas`: Estratégias práticas de estudo e motivação (rotina, revisões, comunidade, técnicas de foco).
- `depoimentos`: Pequenas histórias de pessoas que ingressaram em TI superando dificuldades.
- `login`: Formulários de login e cadastro com upload de foto (interface local, sem back-end visível no repositório).
- `faq`: Perguntas frequentes com respostas sobre começar em TI.
- `contato`: Formulário (com placeholder para Formspree) e informações de contato (e-mail, WhatsApp, LinkedIn, Instagram) e mapa incorporado.
- `newsletter`: Formulário de inscrição para receber conteúdos por e-mail.
- `footer`: Links rápidos, redes sociais e aviso de direitos autorais.


## Estrutura de arquivos (projeto)

Arquivos e pastas principais:

```
index.html
perfil.html
recuperar-senha.html
css/
	style.css
	style-areas.css
	style-como-comecar.css
	style-dicas.css
	style-inclusao-social.css
	style-porque-ti.css
js/
	script.js
pages/
	areas.html
	como-comecar.html
	dicas.html
	inclusao-social.html
	porque-ti.html
```

- `index.html`: página inicial (descrita acima).
- `pages/*.html`: versões dedicadas para cada tema principal (conteúdo expandido das seções).
- `css/`: estilos globais e específicos por página.
- `js/script.js`: scripts de interação.