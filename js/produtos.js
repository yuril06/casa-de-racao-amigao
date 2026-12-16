/* CATÁLOGO DA AMIGÃO
   Para trocar um produto: mude o nome, o detalhe e a foto (que fica em img/produtos).
   Para tirar um produto: apague a linha dele.
   O botão "Pedir" monta a mensagem do WhatsApp sozinho, com nome + detalhe. */

window.WHATSAPP = '5511952929906';

window.CATALOGO = [
  { id: 'caes', nome: 'Cães', cor: 'azul', itens: [
    { nome: 'Pedigree Adulto', detalhe: 'Carne e vegetais, 20 kg', foto: 'pedigree20' },
    { nome: 'Golden Special', detalhe: 'Adultos, frango e carne, 15 kg', foto: 'golden' },
    { nome: 'Special Dog Ultralife', detalhe: 'Raças médias e grandes, frango', foto: 'specialdog' },
    { nome: 'Premier Shih Tzu', detalhe: 'Raças específicas, adultos', foto: 'premier' },
    { nome: 'Golden Mini Bits', detalhe: 'Porte pequeno, carne e arroz', foto: 'goldenpeq' }
  ]},
  { id: 'gatos', nome: 'Gatos', cor: 'creme', itens: [
    { nome: 'Whiskas Adulto', detalhe: 'Sabor carne, 2,7 kg', foto: 'whiskas' },
    { nome: 'Golden Gatos', detalhe: 'Adultos, sabor carne', foto: 'goldengato' },
    { nome: 'Golden Castrados', detalhe: 'Frango e carne', foto: 'goldencast' },
    { nome: 'Sachê Whiskas', detalhe: 'Frango ao molho, 85 g', foto: 'whisache' },
    { nome: 'Areia Pipicat Bio', detalhe: 'Granulado de milho, 4 kg', foto: 'areia' }
  ]},
  { id: 'petiscos', nome: 'Petiscos', cor: 'verde', itens: [
    { nome: 'Dentastix', detalhe: 'Cães de 10 a 25 kg, 7 unidades', foto: 'dentastix' },
    { nome: 'Bifinho Joy', detalhe: 'Sabor carne, 1 kg', foto: 'bifinho' },
    { nome: 'Biscrok Pedigree', detalhe: 'Biscoito multi sabor, 1 kg', foto: 'ped_c' },
    { nome: 'Bifinho Keldog', detalhe: 'Cereais e maçã, 55 g', foto: 'keldog' },
    { nome: 'Sachê Pedigree', detalhe: 'Sênior, carne ao molho, 100 g', foto: 'pedsache_a' }
  ]},
  { id: 'cuidados', nome: 'Pulgas e higiene', cor: 'azul', itens: [
    { nome: 'Simparic 40 mg', detalhe: 'Cães de 10 a 20 kg, 3 comprimidos', foto: 'simparic' },
    { nome: 'NexGard', detalhe: 'Cães de 10 a 25 kg, 3 tabletes', foto: 'nexgard' },
    { nome: 'Frontline Gatos', detalhe: 'Pipeta de aplicar na pele', foto: 'frontline' },
    { nome: 'Tapete MyHug', detalhe: '80 x 60 cm, 30 unidades', foto: 'tapete' }
  ]},
  { id: 'aves', nome: 'Aves, coelhos e peixes', cor: 'creme', itens: [
    { nome: 'Nutrópica Coelho', detalhe: 'Coelho adulto, 500 g', foto: 'coelho' },
    { nome: 'Nutrópica Calopsita', detalhe: 'Extrusada natural, 300 g', foto: 'calopsita' },
    { nome: 'Sementes Periquito', detalhe: 'Mistura Zoo Birds, 500 g', foto: 'mistura' },
    { nome: 'Megazoo Calopsita', detalhe: 'Mix de sementes, 300 g', foto: 'calopsitamix' },
    { nome: 'Alcon Bottom Fish', detalhe: 'Peixes de fundo, 150 g', foto: 'peixe' }
  ]},
  { id: 'acessorios', nome: 'Acessórios', cor: 'verde', itens: [
    { nome: 'Caminha Ossinho', detalhe: 'Tecido azul, com almofada', foto: 'cama' },
    { nome: 'Comedouro de inox', detalhe: 'Pesado, não vira fácil', foto: 'comedouro' },
    { nome: 'Peitoral', detalhe: 'Diga o porte do seu cachorro', foto: 'guia' },
    { nome: 'Bola de borracha', detalhe: 'Para buscar e morder', foto: 'bola' }
  ]}
];

/* Os produtos que giram na capa do site */
window.CAPA = [
  { nome: 'Ração Pedigree Adulto 20 kg', chamada: 'Ração para cães de todo porte', foto: 'pedigree20' },
  { nome: 'Ração Whiskas 2,7 kg', chamada: 'Ração, sachê e areia para gatos', foto: 'whiskas' },
  { nome: 'Dentastix', chamada: 'Petiscos, bifinhos e biscoitos', foto: 'dentastix' },
  { nome: 'Sementes para periquito', chamada: 'Comida de ave, coelho e peixe', foto: 'mistura' },
  { nome: 'Ração Golden Special 15 kg', chamada: 'Golden, Premier e Special Dog', foto: 'golden' },
  { nome: 'Tapete higiênico MyHug', chamada: 'Higiene para o dia a dia', foto: 'tapete' },
  { nome: 'Ração Premier Shih Tzu', chamada: 'Ração para raças específicas', foto: 'premier' }
];
