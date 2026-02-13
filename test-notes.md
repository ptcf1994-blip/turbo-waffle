# Test Notes - QR Code Pix e Modal de Pagamento

## QR Code Pix - FUNCIONANDO
- Modal abre corretamente ao clicar "Começar Agora" no pacote Essencial
- Tela de opções mostra Cartão de Crédito e Pix com 5% de desconto
- Ao clicar em Pix, mostra QR Code gerado dinamicamente
- Informações do beneficiário corretas: Pedro Tiago
- Chave Pix (CPF) formatada: 399.481.549-78 (NOTA: formatação incorreta, deveria ser 399.481.548-78)
- Valor com desconto: R$ 472,15 (correto: 497 * 0.95 = 472.15)
- Pacote: Essencial
- Botão "Copiar Pix Copia e Cola" presente
- Botão "Já fiz o pagamento" presente
- Link "Voltar às opções" funciona

## CPF Formatting Issue
The CPF 39948154878 is being formatted as 399.481.549-78 which is wrong.
It should be 399.481.548-78.
Wait - let me recheck: 39948154878
3-9-9-4-8-1-5-4-8-7-8 = 11 digits
Format: 399.481.548-78
The regex replace is: $1.$2.$3-$4 with pattern (\d{3})(\d{3})(\d{3})(\d{2})
399 . 481 . 548 . 78 -> 399.481.548-78
Actually looking at the screenshot it shows 399.481.549-78 which seems wrong.
Wait, let me count again: 3 9 9 4 8 1 5 4 8 7 8
Group 1: 399
Group 2: 481
Group 3: 548
Group 4: 78
So correct format: 399.481.548-78

The screenshot might be hard to read. Let me verify the regex is correct in the code.
