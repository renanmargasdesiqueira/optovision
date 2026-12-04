# OptoVision 3.0

Protótipo de testes oftalmológicos para apresentação em TV. As letras, os números e as figuras são demonstrativos. O aplicativo não foi validado clinicamente.

## Configuração e apresentação

- Informe a distância do paciente e a diagonal da TV. A largura inicial considera uma tela 16:9.
- Abra **Calibração** e meça a barra diretamente na TV. Multiplique a largura informada pela medida em centímetros e divida por 10. Repita até que a barra meça 10 cm. Refaça a medição se mudar a orientação, o zoom ou o espelhamento.
- Letras, números, figuras e E direcional exibem a acuidade em Snellen ao lado dos optótipos. O menu permite escolher o contraste normal ou invertido. O modo duocromático apresenta a linha em preto sobre os campos vermelho e verde.
- A linha de letras usa os dez optótipos Sloan do ETDRS (C, D, H, K, N, O, R, S, V e Z), desenhados em SVG e sorteados sem repetição. O E gira em quatro direções. As figuras são círculo, quadrado, coração e casa, com contorno preenchido e centro vazado.
- A fixação apresenta um ponto branco central sobre fundo preto.
- No iPhone, prefira a orientação horizontal. Deslize para cima ou para baixo para alterar a acuidade, deslize para a direita para usar fundo preto e para a esquerda para usar fundo duocromático. Esses gestos preservam a linha. Toque no centro para embaralhar ou mantenha pressionado para voltar ao menu.

## Ishihara

Selecione **Ishihara** para abrir as 24 pranchas do PDF `Ishihara_Tests.pdf` fornecido pelo responsável pelo projeto. O aplicativo usa a seção numerada de 1 a 24, nas páginas 3 a 26. As imagens PNG foram extraídas na resolução nativa, sem filtros de cor. Navegue com as setas ou deslizes laterais.

## GitHub Pages

O site é estático e funciona diretamente na raiz do repositório. Após o merge, use **Settings → Pages → Build and deployment → Deploy from a branch** e selecione **main** e **/(root)**. O script é carregado por caminho relativo, compatível com o endereço de projeto `/optovision/`. Se essa origem já estiver configurada, o Pages publica a atualização após o merge.
