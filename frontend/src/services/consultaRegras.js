import { ErroDeCampo } from './erros.js';

export const STATUS = ['agendada', 'confirmada', 'cancelada'];

// as mesmas regras do consultaService do backend, pra não gastar requisição à toa
export function prepararConsulta({ pacienteId, dataHora, motivo, status }) {
  const dados = {
    pacienteId: Number(pacienteId),
    dataHora: (dataHora ?? '').trim(),
    motivo: (motivo ?? '').trim(),
    status: status || 'agendada',
  };
  if (!dados.pacienteId) throw new ErroDeCampo('pacienteId', 'Escolha o paciente.');
  if (!dados.dataHora || Number.isNaN(Date.parse(dados.dataHora))) {
    throw new ErroDeCampo('dataHora', 'Informe a data e a hora da consulta.');
  }
  if (!dados.motivo) throw new ErroDeCampo('motivo', 'Informe o motivo da consulta.');
  if (!STATUS.includes(dados.status)) throw new ErroDeCampo('status', 'Escolha um status da lista.');
  return dados;
}
