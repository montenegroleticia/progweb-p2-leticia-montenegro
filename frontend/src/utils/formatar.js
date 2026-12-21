// "2026-12-01T09:00" vira "01/12/2026 09:00"
export function formatarDataHora(dataHora) {
  const data = new Date(dataHora);
  if (Number.isNaN(data.getTime())) return dataHora;
  return data.toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
}
