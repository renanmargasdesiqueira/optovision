# OptoVision 3.0

Protótipo de testes oftalmológicos para apresentação em TV. As letras, os números e as figuras são demonstrativos. O aplicativo não foi validado clinicamente.

## Configuração e apresentação

- Informe a distância do paciente e a diagonal da TV. A largura inicial considera uma tela 16:9.
- Abra **Calibração** e meça a barra diretamente na TV. Multiplique a largura informada pela medida em centímetros e divida por 10. Repita até que a barra meça 10 cm. Refaça a medição se mudar a orientação, o zoom ou o espelhamento.
- Letras, números, figuras e Landolt C exibem a acuidade em Snellen ao lado dos optótipos. O menu permite escolher o contraste normal ou invertido. O modo duocromático apresenta os mesmos símbolos pretos nos dois campos, vermelho e verde.
- No iPhone, prefira a orientação horizontal. Deslize para cima ou para baixo para alterar a acuidade, deslize lateralmente ou toque duas vezes para trocar os símbolos e mantenha pressionado para voltar ao menu.

## Ishihara

Selecione **Ishihara** e inicie a apresentação. O modo padrão abre as 32 pranchas da 7ª edição integral de Shinobu Ishihara, publicada pela Kanehara & Co. em 1937. As pranchas são exibidas na ordem do volume e carregadas pela API IIIF da Biblioteca Nacional da Dieta do Japão. O acervo identifica essa edição como domínio público. Os recortes isolam as pranchas sem aplicar filtros de cor. [Edição digitalizada](https://doi.org/10.11501/1679359) · [Manifesto IIIF](https://dl.ndl.go.jp/api/iiif/1679359/manifest.json)

O carregamento da coleção histórica exige internet. Como opção, **Importar edição de 38 pranchas** aceita arquivos locais de uma fonte autorizada, numerados de `01` a `38` e com extensão JPG, JPEG ou PNG. Navegue com as setas ou deslizes laterais.

## GitHub Pages

O site é estático e funciona diretamente na raiz do repositório. Após o merge, use **Settings → Pages → Build and deployment → Deploy from a branch** e selecione **main** e **/(root)**. O script é carregado por caminho relativo, compatível com o endereço de projeto `/optovision/`. Se essa origem já estiver configurada, o Pages publica a atualização após o merge.
