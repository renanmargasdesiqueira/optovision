# OptoVision 3.0

Protótipo de testes oftalmológicos para apresentação em TV. As letras, os números e as figuras são demonstrativos. O aplicativo não foi validado clinicamente.

## Configuração e apresentação

- Com uma trena, meça a largura e a altura da área visível da TV, sem a moldura, e informe as duas medidas em centímetros. Informe também a distância do paciente em metros para os optótipos.
- Com o iPhone na horizontal e o AirPlay ativo, escolha **Calibração → Exibir barra de 10 cm**. Meça na TV entre as duas marcas verticais, mantenha a tela pressionada para voltar ao menu, digite a medida obtida e toque em **Aplicar medida**. A medida corrige o tamanho dos optótipos e das próximas barras. Exiba a barra novamente para conferir os 10 cm. A última calibração aplicada, com as dimensões da TV e a distância do paciente, é recuperada ao reabrir o aplicativo no mesmo dispositivo e no mesmo navegador ou ícone. Uma nova calibração aplicada substitui a anterior. Repita a calibração se mudar a TV, o zoom, a orientação ou o espelhamento.
- A apresentação de optótipos começa em 20/200 com três símbolos centralizados. O canto inferior direito mostra a acuidade em Snellen, decimal e logMAR. Letras Sloan e números têm desenhos vetoriais na mesma grade. O E gira em quatro direções. Círculo, quadrado, coração e casa têm centro vazado.
- Deslize para cima para facilitar a leitura ou para baixo para dificultá-la. A cada mudança de acuidade, a nova linha de letras ou números é sorteada sem reutilizar símbolos da linha anterior.
- Deslize para a direita para alternar o fundo preto e branco. Deslize para a esquerda para mostrar vermelho/verde, depois verde/vermelho e depois branco. Esses deslizes preservam a linha.
- Toque no centro para embaralhar. Um toque duplo no centro muda a quantidade na sequência 3 → 5 → 1 → 3. Mantenha pressionado para voltar ao menu.
- Nos níveis 20/400 e 20/800, se a quantidade selecionada não couber, o aplicativo tenta exibir menos optótipos na ordem 5 → 3 → 2 → 1, preservando o tamanho calibrado. Em 20/800, quando um optótipo sozinho ultrapassa a área da tela, ele continua centralizado e pode aparecer cortado nas bordas.
- O dial astigmático alterna por deslizes laterais entre o círculo inicial de estrias pretas com centro vazado e o relógio de estrias triplas. A grade de Amsler apresenta 20 × 20 quadrículas e ponto central. Mantenha pressionado para voltar ao menu.
- A fixação apresenta um ponto branco com diâmetro de 40 unidades do SVG, centralizado sobre fundo preto.

## Ishihara

Selecione **Ishihara** para abrir as 24 pranchas do PDF `Ishihara_Tests.pdf` fornecido pelo responsável pelo projeto. O aplicativo usa a seção numerada de 1 a 24, nas páginas 3 a 26. As imagens PNG foram extraídas na resolução nativa, sem filtros de cor. Deslize para a esquerda para avançar ou para a direita para voltar à prancha anterior. Mantenha pressionado para abrir o menu.

## Tela de início do iPhone e AirPlay

Abra o [OptoVision no Safari](https://renanmargasdesiqueira.github.io/optovision/). Toque em **Compartilhar**, depois em **Adicionar à Tela de Início**. Se aparecer **Abrir como App da Web**, deixe essa opção ativada e toque em **Adicionar**.

O OptoVision solicita que a tela permaneça acesa enquanto estiver visível. O bloqueio é liberado pelo iPhone quando o aplicativo vai para segundo plano. Para usar esse recurso pelo ícone da Tela de Início, é necessário iOS 18.4 ou posterior.

Para espelhar, conecte o iPhone e a TV compatível ou Apple TV à mesma rede Wi-Fi. Na Central de Controle do iPhone, toque em **Espelhar a Tela** e escolha a TV. Abra o OptoVision pelo ícone e confira a barra de 10 cm na TV.

## GitHub Pages

O GitHub Pages publica a pasta raiz de `main`. Os recursos usam caminhos relativos para funcionar no endereço de projeto `/optovision/`.
