Nome: Luís Arthur Maia Cortêz
Campus: FACIMA
Curso: Ciência da computação
Período: 4°

Módulo de Computação Gráfica: HTML5 Canvas
Este repositório contém dois projetos distintos desenvolvidos em HTML5 Canvas, utilizando JavaScript e CSS, que demonstram técnicas de renderização e animação gráfica no navegador. Todos os requisitos foram cumpridos utilizando arquivos HTML autocontidos, conforme solicitado.

1. Imagem Estática com Perspectiva 3D
(Arquivo: Principal.html)

Objetivo
Desenhar uma imagem vetorial complexa (Árvore com Flores) usando comandos básicos do Canvas 2D e aplicar uma transformação tridimensional para demonstração de profundidade.

Detalhes Técnicos
Desenho 2D: O JavaScript utiliza fillRect (para o tronco) e arc (para a copa e as cinco flores) para desenhar as formas geométricas com cores específicas (#8B4513, #228B22, #FF69B4).

Transformação CSS: O elemento Canvas é posicionado no espaço 3D usando as seguintes propriedades:

transform: perspective(900px) rotateX(20deg) rotateY(-5deg)

Dimensões: O Canvas é renderizado com 200x150 pixels, conforme o requisito.

2. Animação de Sprites (Simulação GIF)
(Arquivo: Gif.html)

Objetivo
Criar uma animação fluida, semelhante a um GIF, utilizando uma sequência de imagens (sprites) desenhadas no Canvas.

Detalhes Técnicos
Sprites: A animação utiliza 9 frames (imagens PNG) para simular uma explosão. É crucial que as imagens (1.png a 9.png) estejam na subpasta sprites/ para que o carregamento funcione.

Controle de Animação: O JavaScript gerencia a animação com:

Carregamento Assíncrono: As imagens são carregadas na memória antes do início da animação.

requestAnimationFrame: Utilizado para garantir um loop de renderização suave e eficiente, sincronizado com a taxa de atualização do navegador.

ctx.drawImage: Função principal usada para desenhar o frame atual no Canvas a cada ciclo, limpando o anterior, criando a ilusão de movimento.

🚀 Como Executar os Projetos
Estrutura de Arquivos: Certifique-se de que sua pasta de projeto possui a seguinte estrutura (com os arquivos gerados):

/seu_repositorio
├── Canvas_Imagem.html
├── Canvas_Animacao_Sprite.html
└── /sprites
    ├── 1.png
    ├── ...
    └── 9.png

Visualização: Basta abrir os arquivos .html diretamente no seu navegador. Não é necessário um servidor web.