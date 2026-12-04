# OptoVision 3.0

Protótipo de testes oftalmológicos para apresentação em TV. As letras, os números e as figuras são demonstrativos. O aplicativo não foi validado clinicamente.

## Configuração e apresentação

- Informe a distância do paciente e a diagonal da TV. A largura inicial considera uma tela 16:9.
- Abra **Calibração** e meça a barra diretamente na TV. Multiplique a largura informada pela medida em centímetros e divida por 10. Repita até que a barra meça 10 cm. Refaça a medição se mudar a orientação, o zoom ou o espelhamento.
- Letras, números, figuras e Landolt C exibem a acuidade em Snellen ao lado dos optótipos. O menu permite escolher o contraste normal ou invertido. O modo duocromático apresenta os mesmos símbolos pretos nos dois campos, vermelho e verde.
- No iPhone, prefira a orientação horizontal. Deslize para cima ou para baixo para alterar a acuidade, deslize lateralmente ou toque duas vezes para trocar os símbolos e mantenha pressionado para voltar ao menu.

## Ishihara

Selecione **Ishihara** e importe as imagens de uma edição de 38 pranchas cuja fonte autorize o uso pretendido. Nomeie os arquivos de `01.jpg` a `38.jpg`, ou use as extensões `.jpeg` ou `.png`. A seleção pode misturar extensões desde que cada número apareça uma única vez. Navegue com as setas ou deslizes laterais. As imagens ficam no navegador durante a sessão. A distribuição do aplicativo não inclui imagens.

## GitHub Pages

O site é estático e funciona diretamente na raiz do repositório. Após o merge, use **Settings → Pages → Build and deployment → Deploy from a branch** e selecione **main** e **/(root)**. O script é carregado por caminho relativo, compatível com o endereço de projeto `/optovision/`. Se essa origem já estiver configurada, o Pages publica a atualização após o merge.
