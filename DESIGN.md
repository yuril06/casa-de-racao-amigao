# DESIGN.md: Casa de Ração Amigão

## Ideia
O site é um **álbum de figurinhas**. Bichos, embalagens e ilustrações são adesivos com borda branca, colados em campos de cor chapada. Na capa, o produto que gira troca o bicho e a cor da tela inteira.

## Cores
| Token | Valor | Uso |
| --- | --- | --- |
| `--tinta` | `#2b1409` | todo texto, todo botão principal, contorno das ilustrações |
| `--branco` | `#ffffff` | fundo neutro, borda dos adesivos, painéis |
| `--laranja` / `-2` / `-3` | `#ff7a21` `#f4630a` `#ffa257` | cachorro, marca, rodapé |
| `--rosa` / `-2` / `-3` | `#ff9db7` `#f97f9f` `#ffc3d2` | gato |
| `--azul` / `-2` / `-3` | `#74cdf5` `#48b5e8` `#aee3fb` | passarinho, banho |
| `--verde` / `-2` / `-3` | `#a4da6c` `#82c544` `#c9eca2` | coelho, localização |
| `--amarelo` | `#ffcb3d` | preços, destaque |
| `--lilas` | `#cdb9ff` | só na linha Hydra, cor da embalagem |

Cor de bicho é fixa: cachorro é sempre laranja, gato sempre rosa, e assim por diante. Texto é sempre `--tinta` sobre cor; nunca branco sobre cor clara.

## Tipo
- **Títulos:** Bagel Fat One, 400, entrelinha 0.95, até duas linhas.
- **Texto:** Roundo 500 (600 em ênfase), mínimo 14px, corpo 17 a 19px.

## Forma
- Painel: raio 32px. Botão: pílula. Nada de sombra, degradê, vidro ou linha fina.
- Adesivo de foto: borda branca já na imagem. Adesivo desenhado: contorno `--tinta` de 3.5 em 100, borda branca por `drop-shadow` sem desfoque.
- Adesivo fica levemente torto (até 14 graus) e pode sair do painel. Nunca cobre texto nem botão.

## Movimento
- Entrada com `cubic-bezier(.22,1,.36,1)`; troca de bicho em 600ms. Só `transform` e `opacity` (a cor de fundo da capa é a exceção).
- Todo carrossel automático tem botão de pausa. `prefers-reduced-motion` desliga tudo.

## Voz
Português falado, frase curta. O botão diz o que acontece. Preço sempre com a ressalva da tabela da loja.
