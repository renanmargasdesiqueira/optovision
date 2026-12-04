# OptoVision 3.0

Protótipo de testes oftalmológicos para apresentação em TV. As letras, os números e as figuras são demonstrativos. O aplicativo não foi validado clinicamente.

## Configuração e apresentação

- Informe a distância do paciente e a diagonal da TV. A largura inicial considera uma tela 16:9.
- Abra **Calibração** e meça a barra diretamente na TV. Multiplique a largura informada pela medida em centímetros e divida por 10. Repita até que a barra meça 10 cm. Refaça a medição se mudar a orientação, o zoom ou o espelhamento.
- A apresentação de optótipos começa em 20/200 com três símbolos centralizados. O canto inferior direito mostra a acuidade em Snellen, decimal e logMAR. Letras Sloan e números têm desenhos vetoriais na mesma grade. O E gira em quatro direções. Círculo, quadrado, coração e casa têm centro vazado.
- Deslize para cima para dificultar a leitura ou para baixo para facilitá-la. A cada mudança de acuidade, a nova linha de letras ou números é sorteada sem reutilizar símbolos da linha anterior.
- Deslize para a direita para alternar o fundo preto e branco. Deslize para a esquerda para mostrar vermelho/verde, depois verde/vermelho e depois branco. Esses deslizes preservam a linha.
- Toque no centro para embaralhar. Um toque duplo no centro muda a quantidade na sequência 3 → 1 → 5 → 3. Mantenha pressionado para voltar ao menu.
- A escala inclui 28/800. Nesse nível, a linha pode exibir três ou um optótipo, conforme o espaço disponível e a calibração.
- O dial astigmático alterna por deslizes laterais entre um relógio com estrias triplas, um relógio com estrias simples e um leque semicircular com estrias a cada 15°. A grade de Amsler apresenta 20 × 20 quadrículas e ponto central. Mantenha pressionado para voltar ao menu.
- A fixação apresenta um ponto branco com diâmetro de 40 unidades do SVG, centralizado sobre fundo preto.

## Ishihara

Selecione **Ishihara** para abrir as 24 pranchas do PDF `Ishihara_Tests.pdf` fornecido pelo responsável pelo projeto. O aplicativo usa a seção numerada de 1 a 24, nas páginas 3 a 26. As imagens PNG foram extraídas na resolução nativa, sem filtros de cor. Deslize para a esquerda para avançar ou para a direita para voltar à prancha anterior. Mantenha pressionado para abrir o menu.

## GitHub Pages

O site é estático e funciona diretamente na raiz do repositório. Após o merge, use **Settings → Pages → Build and deployment → Deploy from a branch** e selecione **main** e **/(root)**. O script é carregado por caminho relativo, compatível com o endereço de projeto `/optovision/`. Se essa origem já estiver configurada, o Pages publica a atualização após o merge.
