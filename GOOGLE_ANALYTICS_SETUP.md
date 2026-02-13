# Configuração do Google Analytics 4 (GA4)

## Status Atual
O código do Google Analytics 4 já está integrado no site, mas você precisa substituir o **ID de medição placeholder** (`G-XXXXXXXXXX`) pelo seu ID real.

## Como Configurar

### Passo 1: Criar uma Propriedade GA4
1. Acesse [Google Analytics](https://analytics.google.com/)
2. Faça login com sua conta Google
3. Clique em **"Administrador"** (ícone de engrenagem no canto inferior esquerdo)
4. Na coluna **"Conta"**, clique em **"+ Criar conta"** (ou selecione uma conta existente)
5. Na coluna **"Propriedade"**, clique em **"+ Criar propriedade"**
6. Preencha as informações:
   - **Nome da propriedade**: "Pedro Tiago - Criação de Conteúdo"
   - **Fuso horário**: Brasil (GMT-3)
   - **Moeda**: Real brasileiro (BRL)
7. Clique em **"Avançar"** e preencha as informações sobre o negócio
8. Clique em **"Criar"** e aceite os termos de serviço

### Passo 2: Configurar o Fluxo de Dados
1. Após criar a propriedade, você será direcionado para configurar o fluxo de dados
2. Selecione **"Web"**
3. Preencha:
   - **URL do site**: `https://pedrotiago.manus.space` (ou seu domínio customizado)
   - **Nome do fluxo**: "Site Pedro Tiago"
4. Clique em **"Criar fluxo"**

### Passo 3: Copiar o ID de Medição
1. Após criar o fluxo, você verá o **ID de medição** no formato `G-XXXXXXXXXX`
2. **Copie esse ID** (exemplo: `G-ABC123XYZ`)

### Passo 4: Substituir no Código
1. Abra o arquivo `client/index.html` do projeto
2. Localize as duas ocorrências de `G-XXXXXXXXXX` (linhas 77 e 82)
3. Substitua ambas pelo seu ID de medição real
4. Salve o arquivo

**Antes:**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

**Depois (exemplo com ID G-ABC123XYZ):**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ABC123XYZ"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-ABC123XYZ');
</script>
```

### Passo 5: Fazer Deploy
1. Após substituir o ID, faça um novo checkpoint no Manus
2. Clique em **"Publish"** para publicar as alterações
3. Aguarde alguns minutos para o Google Analytics começar a coletar dados

## Verificar se Está Funcionando

### Método 1: Relatórios em Tempo Real
1. Acesse [Google Analytics](https://analytics.google.com/)
2. Selecione sua propriedade
3. No menu lateral, clique em **"Relatórios" > "Tempo real"**
4. Abra seu site em outra aba
5. Você deve ver sua visita aparecer no relatório em tempo real em até 30 segundos

### Método 2: Extensão do Chrome
1. Instale a extensão [Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna)
2. Ative a extensão
3. Abra seu site
4. Abra o Console do navegador (F12 > Console)
5. Você verá mensagens do Google Analytics confirmando o envio de dados

## Métricas Importantes para Acompanhar

### Conversões (Eventos Importantes)
- **Cliques em "Começar Agora"** (CTAs principais)
- **Cliques em "Solicitar Orçamento"**
- **Envios do formulário de contato**
- **Cliques nos botões de pagamento (Stripe/Pix)**
- **Cliques no WhatsApp**

### Páginas Mais Visitadas
- Quais seções do site recebem mais atenção
- Taxa de rejeição por página
- Tempo médio na página

### Origens de Tráfego
- Tráfego direto (digitaram o URL)
- Tráfego de busca orgânica (Google)
- Tráfego de redes sociais
- Tráfego de referência (outros sites)

### Dados Demográficos
- Localização geográfica dos visitantes
- Dispositivos utilizados (desktop, mobile, tablet)
- Navegadores e sistemas operacionais

## Configurações Avançadas (Opcional)

### Rastreamento de Eventos Personalizados
Para rastrear cliques em botões específicos, você pode adicionar eventos personalizados no código. Por exemplo:

```javascript
// Rastrear clique no botão de orçamento
gtag('event', 'click', {
  'event_category': 'CTA',
  'event_label': 'Solicitar Orçamento',
  'value': 1
});
```

### Configurar Conversões
1. No Google Analytics, vá em **"Administrador" > "Eventos"**
2. Clique em **"Criar evento"**
3. Configure eventos como conversões (ex: envio de formulário, clique em "Começar Agora")

## Suporte
- [Central de Ajuda do Google Analytics](https://support.google.com/analytics/)
- [Documentação do GA4](https://developers.google.com/analytics/devguides/collection/ga4)

---

**Importante**: Após configurar o GA4, lembre-se de atualizar a Política de Privacidade do site para informar aos visitantes sobre o uso de cookies e coleta de dados de navegação.
