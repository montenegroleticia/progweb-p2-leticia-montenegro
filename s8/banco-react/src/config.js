// O único arquivo que sabe onde a API mora.
// No seu notebook, a API local. No deploy, a variável VITE_API_URL,
// cadastrada no painel da Vercel, traz o endereço da API publicada.
export const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3000';
