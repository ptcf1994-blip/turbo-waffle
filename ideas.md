# Brainstorm de Design — Pedro Tiago Conteúdo

## Contexto
Site profissional para serviço de criação de conteúdo sob demanda para pequenas empresas e empreendedores. O dono é Pedro Tiago. Serviços: posts para redes sociais, apresentações profissionais, vídeos com IA, relatórios e pesquisas de mercado, criação de sites.

---

<response>
## Ideia 1 — "Editorial Contemporâneo"

### Design Movement
Inspirado no design editorial de revistas de negócios premium como Monocle e Bloomberg Businessweek, com tipografia ousada e layouts assimétricos.

### Core Principles
1. **Tipografia como elemento visual dominante** — títulos grandes e impactantes que criam hierarquia dramática
2. **Espaço negativo generoso** — respiro visual que transmite sofisticação e confiança
3. **Contraste deliberado** — alternância entre seções claras e escuras para ritmo visual
4. **Fotografia editorial** — imagens com tratamento cinematográfico

### Color Philosophy
Paleta baseada em tons de carvão profundo (#1A1A2E) com acentos em coral vibrante (#FF6B35) e creme quente (#FFF8F0). O carvão transmite autoridade e profissionalismo, o coral injeta energia criativa, e o creme suaviza a composição geral.

### Layout Paradigm
Layout editorial com grid de 12 colunas quebrado intencionalmente — elementos que "sangram" para fora do grid, criando tensão visual. Hero com split-screen diagonal. Seções alternando entre full-bleed e contidas.

### Signature Elements
- Linhas diagonais e formas geométricas cortando seções
- Números grandes estilizados como marcadores de seção
- Efeito de "recorte" em imagens com clip-path

### Interaction Philosophy
Transições suaves e revelações progressivas. Elementos aparecem com fade-in sutil ao scroll. Hover states com mudança de cor e micro-animações de escala.

### Animation
- Scroll-triggered fade-in com translate-y sutil (20px)
- Hover em cards com elevação de sombra e scale(1.02)
- Números de seção com counter animation
- Transição de cor suave em CTAs (300ms ease)

### Typography System
- Display: **Playfair Display** (700, 900) — para títulos e números de destaque
- Body: **Source Sans 3** (400, 600) — para texto corrido e labels
- Contraste serif/sans-serif cria sofisticação editorial

<probability>0.06</probability>
</response>

---

<response>
## Ideia 2 — "Neo-Brutalist Criativo"

### Design Movement
Neo-brutalismo digital com influências de design gráfico suíço — formas geométricas fortes, tipografia bold, bordas visíveis e uma estética "raw" mas intencional.

### Core Principles
1. **Honestidade visual** — bordas sólidas, sombras hard-offset, sem pretensão de profundidade falsa
2. **Cor como linguagem** — blocos de cor sólida que comunicam energia e ousadia
3. **Grid rígido com rupturas** — estrutura suíça com elementos que quebram o padrão deliberadamente
4. **Tipografia monumental** — letras que são arquitetura, não apenas texto

### Color Philosophy
Fundo off-white (#FFFDF5) com preto intenso (#0D0D0D), amarelo elétrico (#FFD600) como acento primário e azul royal (#2B44FF) como acento secundário. A combinação é energética e memorável — transmite criatividade destemida e modernidade.

### Layout Paradigm
Grid suíço de 4 colunas com elementos que ocupam espaços inesperados. Cards com bordas de 2-3px pretas e sombras offset sólidas. Seções empilhadas com separadores gráficos visíveis.

### Signature Elements
- Sombras hard-offset (4px 4px 0px) em cards e botões
- Bordas pretas grossas (2-3px) em elementos interativos
- Blocos de cor sólida como backgrounds de seção

### Interaction Philosophy
Feedback imediato e tátil. Hover states que movem a sombra offset. Cliques com efeito de "pressionar" (translate + shadow reduction). Tudo é clicável e responsivo de forma óbvia.

### Animation
- Hover em botões: translate(2px, 2px) com redução de sombra
- Cards com entrada staggered (delay incremental)
- Scroll-triggered slide-in lateral
- Marquee horizontal para logos/badges

### Typography System
- Display: **Space Grotesk** (700) — geométrica e moderna para títulos
- Body: **IBM Plex Sans** (400, 500) — técnica e legível
- Monospace accent: **JetBrains Mono** para números e destaques

<probability>0.08</probability>
</response>

---

<response>
## Ideia 3 — "Gradient Flow — Profissional Moderno"

### Design Movement
Design contemporâneo de SaaS premium inspirado em Linear, Vercel e Stripe — clean, com gradientes sutis, glassmorphism leve e micro-interações refinadas.

### Core Principles
1. **Clareza acima de tudo** — hierarquia visual cristalina, cada elemento tem propósito
2. **Profundidade sutil** — camadas com blur, gradientes e sombras suaves criam dimensão sem exagero
3. **Movimento intencional** — animações que guiam o olhar e reforçam a narrativa
4. **Confiança através do polish** — acabamento impecável transmite competência profissional

### Color Philosophy
Base em slate escuro (#0F172A) com gradientes que transitam entre azul profundo (#1E3A5F) e teal (#0D9488). Acentos em âmbar dourado (#F59E0B) para CTAs e destaques. O escuro transmite seriedade, o teal criatividade tecnológica, e o âmbar urgência e valor. Textos em branco/cinza claro para máximo contraste.

### Layout Paradigm
Layout vertical com seções full-width que respiram. Hero com gradiente radial e elementos flutuantes. Cards em grid responsivo com gaps generosos. Seções com backgrounds que transicionam suavemente entre si.

### Signature Elements
- Gradientes radiais sutis como backgrounds de seção
- Cards com borda sutil e backdrop-blur (glassmorphism leve)
- Glow effects em elementos de destaque e CTAs
- Linhas de grid decorativas como textura de fundo

### Interaction Philosophy
Elegância e fluidez. Hover states com glow sutil e elevação. Transições spring-based para naturalidade. Scroll animations que revelam conteúdo progressivamente com stagger.

### Animation
- Hero: elementos com fade-in + scale sutil na entrada (spring physics)
- Cards: hover com translateY(-4px) + box-shadow glow
- Seções: scroll-triggered com IntersectionObserver, fade-in + translateY(30px)
- CTAs: pulse glow animation sutil no idle, scale(1.05) no hover
- Números/stats: counter animation ao entrar na viewport

### Typography System
- Display: **Sora** (600, 700) — geométrica moderna, clean e tech
- Body: **Inter** (400, 500) — máxima legibilidade em telas
- Alternativa body: **DM Sans** para variação

<probability>0.07</probability>
</response>
