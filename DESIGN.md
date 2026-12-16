# DESIGN.md: Casa de Ração Amigão

## Ideia
O site sai da **logo**: o marrom do beagle, o café do contorno, o creme da plaquinha e a letra serifada do "AMIGÃO". A plaquinha vira a etiqueta das fotos. Na capa, o produto que gira troca o bicho e o campo de cor.

## Cores (tiradas da logo)
| Token | Valor | Uso |
| --- | --- | --- |
| `--cafe` / `-2` / `-3` | `#2d1c0b` `#1f1206` `#4a2f17` | texto, botão, tabela de preços, rodapé |
| `--caramelo` / `-2` / `-3` | `#a5550c` `#8a450a` `#bb6a1d` | marca, capa, localização |
| `--areia` / `-2` / `-3` | `#e2b274` `#d49f5c` `#ecc794` | capa, pacote especial |
| `--creme` / `-2` / `-3` | `#fadfb5` `#f1cd97` `#fdf3e2` | banho, Hydra, cartões, botão sobre fundo escuro |
| `--branco` | `#ffffff` | fundo neutro |

Nenhuma cor fora dessa família na interface. A cor viva vem das fotos e das embalagens. Sobre café e caramelo o texto é creme claro e o botão é creme (classe `.escuro`); no resto, texto e botão café.

## Tipo
- **Títulos:** Bitter 800, espaçamento -0.015em, até duas linhas.
- **Texto:** Figtree 500 (600 e 700 em ênfase), mínimo 14px, corpo 17 a 19px.

## Forma
- Foto e cartão: raio 14px. Botão: raio 10px. Plaquinha: raio 18px com contorno café de 3px, só sobre foto.
- Sem sombra, degradê, borda branca de adesivo, onda ou picote.
- Ilustração de item de pet: contorno café, preenchida só com as cores acima. Acompanha, nunca domina.

## Fotos
- Fotos inteiras em `img/fotos`, bichos recortados em `img/bichos`. Um bicho diferente para cada produto da capa.
- Toda foto do Wikimedia Commons tem crédito no rodapé.

## Movimento
- Entrada com `cubic-bezier(.22,1,.36,1)`; troca de bicho em 750ms. Só `transform` e `opacity` (a cor de fundo da capa é a exceção).
- Todo carrossel automático tem botão de pausa. `prefers-reduced-motion` desliga tudo.

## Voz
Português falado, frase curta. O botão diz o que acontece. Preço sempre com a ressalva da tabela da loja.
