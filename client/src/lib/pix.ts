/**
 * Gerador de Payload Pix (BR Code) Estático
 * Segue a especificação EMV QR Code para o arranjo Pix do Banco Central do Brasil.
 *
 * Formato TLV (Tag-Length-Value):
 * - ID 00: Payload Format Indicator
 * - ID 01: Point of Initiation Method
 * - ID 26: Merchant Account Information (Pix)
 * - ID 52: Merchant Category Code
 * - ID 53: Transaction Currency
 * - ID 54: Transaction Amount
 * - ID 58: Country Code
 * - ID 59: Merchant Name
 * - ID 60: Merchant City
 * - ID 62: Additional Data Field Template
 * - ID 63: CRC16
 */

function tlv(id: string, value: string): string {
  const length = value.length.toString().padStart(2, "0");
  return `${id}${length}${value}`;
}

/**
 * Calcula o CRC16 CCITT-FALSE (polinômio 0x1021)
 * conforme especificação EMV QR Code.
 */
function crc16(payload: string): string {
  let crc = 0xffff;
  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      if (crc & 0x8000) {
        crc = (crc << 1) ^ 0x1021;
      } else {
        crc = crc << 1;
      }
    }
    crc &= 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}

/**
 * Remove acentos e caracteres especiais para conformidade com o padrão EMV.
 */
function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .substring(0, 25);
}

export interface PixPayloadOptions {
  /** Chave Pix (CPF, CNPJ, e-mail, telefone ou chave aleatória) */
  key: string;
  /** Nome do beneficiário */
  receiverName: string;
  /** Cidade do beneficiário */
  receiverCity: string;
  /** Valor da transação em reais (ex: 497.00). Se omitido, o pagador digita o valor. */
  amount?: number;
  /** Identificador da transação (opcional, max 25 chars) */
  identifier?: string;
  /** Se true, o QR Code só pode ser usado uma vez */
  uniqueTransaction?: boolean;
}

/**
 * Gera o payload Pix (BR Code) estático.
 * O resultado pode ser usado para gerar um QR Code ou como "Pix Copia e Cola".
 */
export function generatePixPayload(options: PixPayloadOptions): string {
  const {
    key,
    receiverName,
    receiverCity,
    amount,
    identifier = "***",
    uniqueTransaction = true,
  } = options;

  // ID 00 - Payload Format Indicator
  const id00 = tlv("00", "01");

  // ID 01 - Point of Initiation Method
  // "12" = QR Code de uso único, "11" = reutilizável
  const id01 = tlv("01", uniqueTransaction ? "12" : "11");

  // ID 26 - Merchant Account Information (Pix)
  const gui = tlv("00", "br.gov.bcb.pix");
  const pixKey = tlv("01", key);
  const id26 = tlv("26", gui + pixKey);

  // ID 52 - Merchant Category Code
  const id52 = tlv("52", "0000");

  // ID 53 - Transaction Currency (986 = BRL)
  const id53 = tlv("53", "986");

  // ID 54 - Transaction Amount (opcional)
  const id54 = amount ? tlv("54", amount.toFixed(2)) : "";

  // ID 58 - Country Code
  const id58 = tlv("58", "BR");

  // ID 59 - Merchant Name
  const id59 = tlv("59", normalizeText(receiverName));

  // ID 60 - Merchant City
  const id60 = tlv("60", normalizeText(receiverCity));

  // ID 62 - Additional Data Field Template
  const txid = tlv("05", identifier.substring(0, 25));
  const id62 = tlv("62", txid);

  // Monta o payload sem o CRC
  const payloadWithoutCRC =
    id00 + id01 + id26 + id52 + id53 + id54 + id58 + id59 + id60 + id62;

  // ID 63 - CRC16 (4 caracteres hex)
  // O campo CRC inclui "6304" (ID 63 + comprimento 04) antes do cálculo
  const payloadForCRC = payloadWithoutCRC + "6304";
  const crcValue = crc16(payloadForCRC);

  return payloadForCRC + crcValue;
}
