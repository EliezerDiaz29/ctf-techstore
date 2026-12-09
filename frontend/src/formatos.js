export const moeda = (v) =>
  Number(v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export const data = (v) => (v ? new Date(v.replace(' ', 'T')).toLocaleDateString('pt-BR') : '');

export const estrelas = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);
