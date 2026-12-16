/* CATÁLOGO DA AMIGÃO
   Para trocar um produto: mude o nome, o detalhe e a foto (que fica em img/produtos).
   Para tirar um produto: apague a linha dele.
   O botão "Pedir" monta a mensagem do WhatsApp sozinho, com nome + detalhe. */

window.WHATSAPP = '5511952929906';

window.CATALOGO = [
  { id: 'caes', nome: 'Cães', fig: 'osso', cor: 'creme', itens: [
    { nome: 'Pedigree Adulto', detalhe: 'Carne e vegetais, 20 kg', foto: 'pedigree20' },
    { nome: 'Golden Special', detalhe: 'Adultos, frango e carne, 15 kg', foto: 'golden' },
    { nome: 'Special Dog Ultralife', detalhe: 'Raças médias e grandes, frango', foto: 'specialdog' },
    { nome: 'Premier Shih Tzu', detalhe: 'Raças específicas, adultos', foto: 'premier' },
    { nome: 'Golden Mini Bits', detalhe: 'Porte pequeno, carne e arroz', foto: 'goldenpeq' }
  ]},
  { id: 'gatos', nome: 'Gatos', fig: 'novelo', cor: 'areia', itens: [
    { nome: 'Whiskas Adulto', detalhe: 'Sabor carne, 2,7 kg', foto: 'whiskas' },
    { nome: 'Golden Gatos', detalhe: 'Adultos, sabor carne', foto: 'goldengato' },
    { nome: 'Golden Castrados', detalhe: 'Frango e carne', foto: 'goldencast' },
    { nome: 'Sachê Whiskas', detalhe: 'Frango ao molho, 85 g', foto: 'whisache' },
    { nome: 'Areia Pipicat Bio', detalhe: 'Granulado de milho, 4 kg', foto: 'areia' }
  ]},
  { id: 'petiscos', nome: 'Petiscos', fig: 'pote', cor: 'caramelo', itens: [
    { nome: 'Dentastix', detalhe: 'Cães de 10 a 25 kg, 7 unidades', foto: 'dentastix' },
    { nome: 'Bifinho Joy', detalhe: 'Sabor carne, 1 kg', foto: 'bifinho' },
    { nome: 'Biscrok Pedigree', detalhe: 'Biscoito multi sabor, 1 kg', foto: 'ped_c' },
    { nome: 'Bifinho Keldog', detalhe: 'Cereais e maçã, 55 g', foto: 'keldog' },
    { nome: 'Sachê Pedigree', detalhe: 'Sênior, carne ao molho, 100 g', foto: 'pedsache_a' }
  ]},
  { id: 'cuidados', nome: 'Pulgas e higiene', fig: 'frasco', cor: 'cafe', itens: [
    { nome: 'Simparic 40 mg', detalhe: 'Cães de 10 a 20 kg, 3 comprimidos', foto: 'simparic' },
    { nome: 'NexGard', detalhe: 'Cães de 10 a 25 kg, 3 tabletes', foto: 'nexgard' },
    { nome: 'Frontline Gatos', detalhe: 'Pipeta de aplicar na pele', foto: 'frontline' },
    { nome: 'Tapete MyHug', detalhe: '80 x 60 cm, 30 unidades', foto: 'tapete' }
  ]},
  { id: 'aves', nome: 'Aves, coelhos e peixes', fig: 'cenoura', cor: 'areia', itens: [
    { nome: 'Nutrópica Coelho', detalhe: 'Coelho adulto, 500 g', foto: 'coelho' },
    { nome: 'Nutrópica Calopsita', detalhe: 'Extrusada natural, 300 g', foto: 'calopsita' },
    { nome: 'Sementes Periquito', detalhe: 'Mistura Zoo Birds, 500 g', foto: 'mistura' },
    { nome: 'Megazoo Calopsita', detalhe: 'Mix de sementes, 300 g', foto: 'calopsitamix' },
    { nome: 'Alcon Bottom Fish', detalhe: 'Peixes de fundo, 150 g', foto: 'peixe' }
  ]},
  { id: 'acessorios', nome: 'Acessórios', fig: 'bola', cor: 'creme', itens: [
    { nome: 'Caminha Ossinho', detalhe: 'Tecido azul, com almofada', foto: 'cama' },
    { nome: 'Comedouro de inox', detalhe: 'Pesado, não vira fácil', foto: 'comedouro' },
    { nome: 'Peitoral', detalhe: 'Diga o porte do seu cachorro', foto: 'guia' },
    { nome: 'Bola de borracha', detalhe: 'Para buscar e morder', foto: 'bola' }
  ]}
];

/* Os produtos que giram na capa. "bicho" escolhe a foto (img/bichos);
   "cena" escolhe a cor da tela: cachorro, gato, passaro ou coelho. */
window.CAPA = [
  { nome: 'Ração Pedigree Adulto 20 kg', chamada: 'Ração para cães de todo porte', foto: 'pedigree20', bicho: 'cachorro', cena: 'cachorro' },
  { nome: 'Dentastix', chamada: 'Petiscos, bifinhos e biscoitos', foto: 'dentastix', bicho: 'corgi', cena: 'coelho' },
  { nome: 'Ração Whiskas 2,7 kg', chamada: 'Ração seca para gatos', foto: 'whiskas', bicho: 'gato', cena: 'gato' },
  { nome: 'Sachê Whiskas', chamada: 'Comida molhada e areia também', foto: 'whisache', bicho: 'empe', cena: 'passaro' },
  { nome: 'Sementes para periquito', chamada: 'Mistura para aves pequenas', foto: 'mistura', bicho: 'periquito', cena: 'cachorro' },
  { nome: 'Mix Megazoo Calopsita', chamada: 'Sementes e extrusados', foto: 'calopsitamix', bicho: 'calopsita', cena: 'coelho' },
  { nome: 'Ração Nutrópica Coelho', chamada: 'Comida para coelhos e roedores', foto: 'coelho', bicho: 'lop', cena: 'gato' },
  { nome: 'Ração Golden Special 15 kg', chamada: 'Golden, Premier e Special Dog', foto: 'golden', bicho: 'rott', cena: 'passaro' }
];
