 const bandeiras = {
    "Brasil": "https://flagcdn.com/w320/br.png",
    "Itália": "https://flagcdn.com/w320/it.png",
    "Japão": "https://flagcdn.com/w320/jp.png",
    "México": "https://flagcdn.com/w320/mx.png",
    "França": "https://flagcdn.com/w320/fr.png"
};
 const data = {
            "Brasil": 
            [
                {   
                    nome: "Feijoada Completa", 
                    img: "https://www.perdigao.com.br/assets/_images/3c2f8ed5e3ba9232144da5010b2438a63bf2ff67.webp.webp",
                    ingredientes: [
                        "500g de feijão preto novo", 
                        "200g de carne-seca cortada em cubos", 
                        "200g de costelinha de porco salgada", 
                        "100g de lombo de porco salgado",
                        "1 gomo de linguiça calabresa defumada em rodelas", 
                        "1 gomo de paio fatiado",
                        "150g de bacon cortado em cubos",
                        "1 cebola grande bem picada",
                        "4 dentes de alho amassados",
                        "3 folhas de louro fresco",
                        "Suco de 1 laranja inteira",
                        "Sal e pimenta-do-reino a gosto"
                    ],
                    preparo: [
                        "Deixe o feijão preto de molho em água fria por cerca de 12 horas. Em recipientes separados, faça o mesmo com as carnes salgadas (carne-seca, costelinha e lombo), trocando a água pelo menos 4 vezes para remover o excesso de sal.",
                        "Em um caldeirão ou panela de pressão grande, adicione o feijão escorrido, a carne-seca e o lombo. Cubra com bastante água limpa, adicione as folhas de louro e cozinhe por 30 minutos após iniciar a pressão.",
                        "Abra a panela com cuidado, adicione a costelinha de porco, a calabresa e o paio fatiados. Se necessário, complete com mais água fervente. Cozinhe em fogo médio-baixo com a panela semi-tampada até que todas as carnes fiquem macias e o caldo encorpar.",
                        "Em uma frigideira separada, frite o bacon até dourar. Use a gordura soltada pelo bacon para refogar a cebola e o alho até ficarem bem dourados.",
                        "Pegue duas conchas cheias de feijão da panela principal, despeje na frigideira com o refogado e amasse os grãos com as costas da concha até formar uma pasta. Retorne essa mistura para o caldeirão principal.",
                        "Adicione o suco de laranja à feijoada (isso ajuda a amaciar as carnes e quebra a sensação de gordura). Misture bem e deixe ferver por mais 15 minutos em fogo baixo para apurar os sabores antes de servir."
                    ]
                },
                { 
                    nome: "Pão de Queijo Mineiro", 
                    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCqdw92Nv4WbutEleMUYhqYHPlki9x2drm4Q&s", 
                    ingredientes: [
                        "500g de polvilho azedo",
                        "1 xícara (200ml) de leite integral",
                        "1/2 xícara (100ml) de óleo de girassol ou soja",
                        "1/2 xícara (100ml) de água",
                        "3 ovos inteiros",
                        "200g de queijo meia cura ralado",
                        "100g de queijo parmesão ralado fino",
                        "1 colher de chá de sal"
                    ], 
                    preparo: [
                        "Em uma panela pequena, junte o leite, o óleo, a água e o sal. Leve ao fogo médio e espere até levantar fervura completa.",
                        "Coloque o polvilho azedo em uma tigela grande. Despeje o líquido fervente por cima para escaldar o polvilho. Misture rapidamente com uma colher de pau até formar uma farofa grossa e úmida. Deixe esfriar por 10 minutos.",
                        "Quando a massa estiver morna, adicione os ovos um a um, misturando bem com as mãos após cada adição. A textura ficará bastante pegajosa.",
                        "Adicione o queijo meia cura e o parmesão ralados. Sove bem a massa até que fique homogênea e comece a desgrudar ligeiramente das mãos. Se necessário, unte as mãos com um fio de óleo.",
                        "Pré-aqueça o forno a 180°C. Com as mãos untadas, molde pequenas bolinhas com a massa.",
                        "Disponha os pães de queijo em uma assadeira grande, mantendo espaço entre eles. Asse por 25 a 30 minutos ou até que fiquem levemente dourados por fora."
                    ] 
                },
                {
                    nome: "Coxinha de Frango com Catupiry",
                    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnoIMLa6UwM2JT2R5T5ephDuEWv78j7c0ssQ&s",
                    ingredientes: [
                        "500g de peito de frango cozido e desfiado",
                        "3 xícaras de farinha de trigo peneirada",
                        "3 xícaras de caldo do cozimento do frango",
                        "2 colheres de sopa de manteiga",
                        "1 cebola média picada",
                        "2 dentes de alho picados",
                        "200g de requeijão cremoso firme (tipo Catupiry)",
                        "1 colher de chá de colorau",
                        "2 ovos batidos e farinha de rosca para empanar",
                        "Óleo para fritura"
                    ],
                    preparo: [
                        "Em uma panela, refogue o alho e a cebola na manteiga. Adicione o frango desfiado, o colorau, sal e pimenta a gosto. Refogue até que o recheio fique bem seco. Desligue o fogo e misture a salsinha. Reserve.",
                        "Para a massa, coloque o caldo do cozimento do frango e as duas colheres de manteiga em uma panela grande e leve ao fogo até ferver.",
                        "Assim que ferver, despeje toda a farinha de trigo de uma só vez. Mexa vigorosamente com uma colher de pau em fogo baixo até a massa desgrudar totalmente do fundo da panela e formar uma bola.",
                        "Coloque a massa sobre uma bancada limpa, espere esfriar um pouco e sove bem com as mãos até que fique completamente lisa e elástica.",
                        "Abra uma pequena porção de massa na palma da mão, coloque uma colher do frango temperado e um pouco de Catupiry no centro. Feche unindo as bordas e molde em formato de gota.",
                        "Passe as coxinhas formadas pelos ovos batidos e em seguida pela farinha de rosca. Frite em óleo bem quente por imersão até dourarem por igual, escorrendo em papel toalha."
                    ]
                },
                {
                    nome: "Moqueca Baiana de Peixe",
                    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCrtdMwfrgRU0HBEPZhPdCNyHuyrx8JUzcIA&s",
                    ingredientes: [
                        "800g de postas de peixe firme (Badejo, Cação ou Namorado)",
                        "Suco de 1 limão",
                        "2 cebolas grandes cortadas em rodelas",
                        "3 tomates maduros cortados em rodelas",
                        "1 pimentão verde e 1 vermelho cortados em rodelas",
                        "200ml de leite de coco",
                        "3 colheres de sopa de azeite de dendê",
                        "Coentro e cebolinha picados a gosto",
                        "2 dentes de alho amassados e sal"
                    ],
                    preparo: [
                        "Tempere as postas de peixe com o suco de limão, o alho amassado e sal. Deixe marinar na geladeira por 30 minutos.",
                        "Em uma panela de barro ou de fundo grosso, faça uma camada no fundo utilizando metade das rodelas de cebola, tomate e pimentões.",
                        "Acomode as postas de peixe marinadas por cima dessa primeira cama de vegetais.",
                        "Cubra o peixe com o restante dos pimentões, tomates e cebolas. Adicione metade do coentro e da cebolinha picados.",
                        "Regue toda a montagem com o leite de coco e o azeite de dendê. Tampe a panela e leve ao fogo médio.",
                        "Deixe cozinhar por cerca de 20 minutos após iniciar a fervura. Evite mexer com colher para não quebrar o peixe; apenas balance a panela de vez em quando. Finalize com o restante das ervas e sirva."
                    ]
                },
                {
                    nome: "Brigadeiro Gourmet",
                    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrTdmUXC7QRRU1Pw6G8UmKvBkdOXDdaAkcqw&s",
                    ingredientes: [
                        "1 lata (395g) de leite condensado",
                        "1 caixinha (200g) de creme de leite (20% de gordura)",
                        "100g de chocolate meio amargo nobre picado",
                        "1 colher de sopa de manteiga sem sal",
                        "Granulado de chocolate belga ou raspas para confeitar"
                    ],
                    preparo: [
                        "Em uma panela de fundo grosso, adicione o leite condensado, o creme de leite, o chocolate picado e a manteiga antes de ligar o fogo. Misture bem até homogeneizar.",
                        "Leve a panela ao fogo médio-baixo, mexendo continuamente com uma espátula de silicone. Certifique-se de raspar bem as laterais e o fundo para o doce não queimar.",
                        "Coozinhe até que a massa engrosse e atinja o 'ponto de bloco', ou seja, quando você levanta a espátula e a massa cai em pedaços espessos, descolando totalmente do fundo da panela.",
                        "Transfira o brigadeiro para um prato untado com pouca manteiga e cubra com plástico filme em contato direto com a massa para não criar película. Deixe esfriar totalmente em temperatura ambiente por 6 horas.",
                        "Com as mãos levemente untadas com água ou manteiga, faça pequenas bolinhas de aproximadamente 15g.",
                        "Passe as bolinhas no granulado de chocolate e acomode-as em forminhas de papel."
                    ]
                }
            ],
            "Itália": [
                { 
                    nome: "Espaguete à Carbonara", 
                    img: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400",
                    ingredientes: [
                        "400g de espaguete de grano duro", 
                        "150g de guanciale ou bacon em cubos", 
                        "4 gemas de ovos",
                        "1 ovo inteiro",
                        "100g de queijo Pecorino Romano ou Parmesão ralado na hora",
                        "Pimenta-do-reino moída na hora a gosto",
                        "Sal grosso para o cozimento da massa"
                    ],
                    preparo: [
                        "Coloque uma panela grande com água para ferver. Assim que abrir fervura, adicione o sal grosso e o espaguete, deixando cozinhar até o ponto al dente.",
                        "Enquanto a massa cozinha, coloque o guanciale ou bacon em uma frigideira grande sem óleo. Frite em fogo médio até que a gordura derreta e os cubos fiquem dourados e crocantes. Desligue o fogo e reserve.",
                        "Em uma tigela separada, misture as 4 gemas, o ovo inteiro, o queijo ralado e uma quantidade generosa de pimenta-do-reino até formar uma pasta homogênea.",
                        "Quando o macarrão estiver pronto, use um pegador para transferi-lo diretamente da água para a frigideira com o guanciale. Reserve uma xícara da água do cozimento.",
                        "Misture bem o macarrão com a gordura do guanciale na frigideira morna (com o fogo desligado).",
                        "Despeje a mistura de ovos e queijo por cima da massa quente. Adicione imediatamente meia concha da água do cozimento reservada e mexa rapidamente. O calor da massa criará um molho cremoso sem cozinhar os ovos em formato de omelete. Sirva na hora."
                    ]
                },
                {
                    nome: "Lasanha à Bolonhesa",
                    img: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400",
                    ingredientes: [
                        "300g de massa para lasanha pré-cozida",
                        "500g de carne moída (patinho ou acém)",
                        "150g de bacon picado",
                        "1 cenoura e 1 talo de salsão bem picados",
                        "1 cebola e 2 dentes de alho picados",
                        "2 latas de tomate pelado picado",
                        "1/2 xícara de vinho tinto seco",
                        "500ml de leite integral, 2 colheres de manteiga e 2 de farinha (para o molho branco)",
                        "300g de queijo muçarela fatiado e 100g de parmesão"
                    ],
                    preparo: [
                        "Para o molho bolonhesa: Doure o bacon, junte a cebola, o alho, a cenoura e o salsão. Adicione a carne moída e frite bem. Despeje o vinho tinto e deixe evaporar. Adicione os tomates pelados e cozinhe em fogo baixo por 1 hora.",
                        "Para o molho branco: Derreta a manteiga, adicione a farinha e cozinhe por 2 minutos. Adicione o leite aos poucos mexendo com um batedor de arame para não empelotar. Cozinhe até engrossar e tempere com sal e noz-moscada.",
                        "Montagem: Em um refratário grande, espalhe uma camada fina de bolonhesa no fundo.",
                        "Faça camadas intercaladas de massa, molho branco, queijo muçarela e molho bolonhesa.",
                        "Repita até completar o refratário, finalizando a última camada com molho, queijo muçarela e o parmesão ralado.",
                        "Asse em forno preaquecido a 200°C cobrindo com papel alumínio por 20 minutos. Retire o papel e deixe dourar por mais 15 minutos."
                    ]
                },
                {
                    nome: "Risoto de Cogumelos",
                    img: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400",
                    ingredientes: [
                        "300g de arroz arbóreo",
                        "50g de cogumelo funghi secchi",
                        "200g de cogumelos frescos (Paris ou Shimeji) fatiados",
                        "1 cebola pequena bem picada",
                        "1/2 xícara de vinho branco seco",
                        "1,5 litro de caldo de legumes quente",
                        "3 colheres de sopa de manteiga gelada",
                        "80g de queijo parmesão ralado",
                        "Azeite de oliva e sal"
                    ],
                    preparo: [
                        "Hidrate o funghi secchi em uma xícara de água morna por 20 minutos. Escorra, pique os cogumelos e junte a água da hidratação coada ao caldo de legumes.",
                        "Em uma frigideira, refogue os cogumelos frescos com um fio de azeite até dourarem. Reserve.",
                        "Em uma panela funda, refogue a cebola no azeite. Adicione o arroz arbóreo e misture bem por 2 minutos até que os grãos fiquem brilhantes.",
                        "Despeje o vinho branco seco e mexa até que evapore por completo.",
                        "Adicione o funghi secchi picado e comece a colocar o caldo de legumes quente, uma concha por vez, mexendo sempre. Só coloque a próxima concha quando o arroz absorver a anterior.",
                        "Após cerca de 18 minutos, quando o arroz estiver al dente, adicione os cogumelos frescos refogados. Desligue o fogo, adicione a manteiga gelada e o parmesão. Mexa vigorosamente para emulsionar o molho e sirva imediatamente."
                    ]
                },
                {
                    nome: "Nhoque de Batata ao Sugo",
                    img: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400",
                    ingredientes: [
                        "1kg de batatas (de preferência tipo Asterix)",
                        "1 xícara e meia de farinha de trigo",
                        "1 gema de ovo",
                        "1 colher de sopa de manteiga",
                        "800g de tomates maduros pelados",
                        "Folhas de manjericão fresco, sal e noz-moscada"
                    ],
                    preparo: [
                        "Asse as batatas com casca embrulhadas em papel alumínio até ficarem macias (isso evita que acumulem água). Descasque-as ainda mornas e passe por um espremedor.",
                        "Espalhe a batata amassada em uma superfície lisa e espere esfriar totalmente. Adicione a gema, a manteiga, sal e noz-moscada.",
                        "Incorpore a farinha de trigo aos poucos com as mãos, misturando sem sovar, apenas até a massa soltar e ficar moldável.",
                        "Corte porções da massa, faça rolinhos compridos e corte em quadradinhos de 2 cm.",
                        "Cozinhe os nhoques em água fervente com sal. Assim que eles subirem para a superfície da água, retire-os imediatamente com uma escumadeira.",
                        "Sirva os nhoques cobertos com o molho feito de tomates pelados aquecido e finalize com manjericão fresco por cima."
                    ]
                },
                {
                    nome: "Tiramisù Clássico",
                    img: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
                    ingredientes: [
                        "400g de queijo Mascarpone",
                        "3 ovos (claras e gemas separadas)",
                        "1/2 xícara de açúcar",
                        "1 xícara de café forte frio e sem açúcar",
                        "3 colheres de sopa de licor de Amaretto ou Rum",
                        "1 pacote (200g) de biscoito tipo Champagne",
                        "Cacau em pó para polvilhar"
                    ],
                    preparo: [
                        "Bata as gemas com o açúcar na batedeira até obter um creme esbranquiçado e leve. Adicione o queijo mascarpone e misture suavemente com um batedor manual.",
                        "Em outra tigela, bata as claras em neve bem firmes. Incorpore as claras em neve ao creme de mascarpone delicadamente, misturando de baixo para cima.",
                        "Misture o café frio com o licor de sua escolha em um prato fundo.",
                        "Passe rapidamente os biscoitos champagne pela mistura de café, cuidando para não encharcar demais.",
                        "Em um refratário, faça uma camada de biscoitos umedecidos e cubra com metade do creme de mascarpone.",
                        "Repita o processo com mais uma camada de biscoitos e finalize com o restante do creme. Cubra e refrigere por no mínimo 6 horas. Polvilhe o cacau em pó antes de servir."
                    ]
                }
            ],
            "Japão": [
                { 
                    nome: "Sushi Hossomaki e Uramaki", 
                    img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400",
                    ingredientes: [
                        "2 xícaras de arroz japonês de grão curto", 
                        "2 xícaras de água", 
                        "4 colheres de sopa de vinagre de arroz",
                        "2 colheres de sopa de açúcar e 1 colher de chá de sal",
                        "Folhas de alga Nori",
                        "200g de salmão fresco cortado em tiras",
                        "1 pepino japonês em tiras finas",
                        "Gergelim torrado"
                    ],
                    preparo: [
                        "Lave o arroz japonês esfregando-o suavemente sob água corrente até que a água saia completamente transparente. Deixe escorrer por 20 minutos.",
                        "Cozinhe o arroz com as duas xícaras de água em panela tampada em fogo baixo por 15 minutos após ferver. Desligue e mantenha abafado por 10 minutos.",
                        "Misture o vinagre de arroz, o açúcar e o sal em fogo baixo apenas até dissolver. Despeje sobre o arroz cozido ainda quente em uma tigela e misture delicadamente com movimentos de corte. Deixe esfriar.",
                        "Coloque a folha de Nori sobre a esteira de bambu. Com as mãos úmidas, espalhe o arroz sobre a alga, deixando uma faixa livre de 1 cm no topo.",
                        "Disponha o salmão ou o pepino no centro do arroz. Enrole firmemente com o auxílio da esteira.",
                        "Corte o rolo em fatias iguais com uma faca bem afiada e úmida e sirva acompanhado de molho shoyu."
                    ]
                },
                {
                    nome: "Ramen Shoyu",
                    img: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400",
                    ingredientes: [
                        "2 pacotes de macarrão para Ramen",
                        "1 litro de caldo de galinha concentrado",
                        "1/2 xícara de molho Shoyu, 2 colheres de Mirin e 1 de saquê culinário (para o Tare)",
                        "4 fatias de lombo de porco cozido",
                        "2 ovos cozidos com gema cremosa",
                        "Cebolinha fatiada e folhas de alga nori"
                    ],
                    preparo: [
                        "Prepare a base (Tare): misture o shoyu, o mirin e o saquê em uma panela pequena e deixe ferver por 2 minutos para evaporar o álcool.",
                        "Aqueça bem o caldo de galinha até que fique fervendo.",
                        "Cozinhe o macarrão para ramen em água fervente pelo tempo indicado na embalagem (cerca de 2 a 3 minutos) e escorra.",
                        "Em cada tigela de servir, coloque duas colheres de sopa do Tare no fundo.",
                        "Despeje o caldo bem quente por cima e adicione o macarrão cozido.",
                        "Decore o prato por cima com as fatias de porco, metade de um ovo cozido, cebolinha picada e uma folha de nori na lateral. Sirva imediatamente."
                    ]
                },
                {
                    nome: "Tempurá Misto",
                    img: "https://images.unsplash.com/photo-1615361413105-6df74ffbe6a4?w=400",
                    ingredientes: [
                        "10 camarões limpos e esticados",
                        "1 cenoura e 1 cebola cortadas em tiras finas",
                        "1/2 xícara de farinha de trigo gelada",
                        "1/2 xícara de amido de milho gelado",
                        "1 ovo",
                        "200ml de água com gás muito gelada",
                        "Óleo para fritura"
                    ],
                    preparo: [
                        "Em uma tigela, misture o ovo com a água com gás bem gelada. Adicione a farinha de trigo e o amido de milho.",
                        "Misture rapidamente usando palitos (hashis), sem bater a massa. Ela deve ficar fria e com alguns pequenos grumos.",
                        "Passe os camarões e os legumes na farinha de trigo seca para retirar a umidade antes de passar na massa líquida.",
                        "Mergulhe os ingredientes na massa líquida gelada e coloque imediatamente para fritar em óleo preaquecido a 180°C.",
                        "Frite por 2 a 3 minutos até que a massa fique firme e levemente dourada clara. Escorra em papel absorvente."
                    ]
                },
                {
                    nome: "Chicken Katsu",
                    img: "https://images.unsplash.com/photo-1591814468924-caf88d1232e1?w=400",
                    ingredientes: [
                        "2 peitos de frango cortados em filés grossos",
                        "Sal e pimenta-do-reino branca a gosto",
                        "1/2 xícara de farinha de trigo",
                        "1 ovo batido",
                        "1 xícara de farinha Panko",
                        "Óleo para fritura",
                        "Molho Tonkatsu para acompanhar"
                    ],
                    preparo: [
                        "Abra os filés de frango e bata levemente para padronizar a espessura. Tempere com sal e pimenta branca.",
                        "Passe os filés primeiro na farinha de trigo, batendo para remover o excesso.",
                        "Passe na sequência pelo ovo batido, cobrindo toda a superfície da carne.",
                        "Finalize passando os filés pela farinha Panko, pressionando bem com as mãos para fixar os flocos.",
                        "Frite em óleo a 170°C por cerca de 4 a 5 minutos de cada lado até que fiquem dourados e crocantes. Corte em fatias e sirva com o molho Tonkatsu."
                    ]
                },
                {
                    nome: "Yakisoba Clássico",
                    img: "https://images.unsplash.com/photo-1526318896980-cf78c088247c?w=400",
                    ingredientes: [
                        "300g de macarrão para Yakisoba",
                        "200g de carne bovina em tiras finas",
                        "200g de peito de frango em tiras",
                        "1 xícara de repolho cortado em pedaços grandes",
                        "1/2 cenoura fatiada fina e 1/2 xícara de brócolis",
                        "1/2 xícara de molho para yakisoba pronto",
                        "Óleo de gergelim e azeite"
                    ],
                    preparo: [
                        "Cozinhe o macarrão em água fervente até ficar al dente. Escorra. Em uma frigideira grande ou Wok, adicione um fio de óleo e doure levemente o macarrão. Reserve.",
                        "Na mesma panela bem quente, adicione mais óleo e frite as tiras de carne e frango até dourarem.",
                        "Adicione a cenoura e os brócolis, refogando por 2 minutos. Acrescente o repolho e misture rapidamente em fogo alto.",
                        "Retorne o macarrão reservado para a panela junto com as carnes e os legumes.",
                        "Despeje o molho para yakisoba por cima e misture bem até o molho encorpar e envolver todos os ingredientes. Finalize com gotas de óleo de gergelim."
                    ]
                }
            ],
            "México": [
                { 
                    nome: "Tacos de Carne Asada", 
                    img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400",
                    ingredientes: [
                        "8 mini tortillas de milho", 
                        "400g de contrafilé ou fraldinha cortado em cubos pequenos", 
                        "Suco de 1 limão",
                        "1 colher de chá de cominho e 1 colher de sopa de páprica defumada",
                        "2 abacates maduros (tipo Avocado)",
                        "1 tomate picado sem sementes e 1/2 cebola roxa picada",
                        "Coentro fresco picado e sal a gosto"
                    ],
                    preparo: [
                        "Tempere a carne em cubos com o suco de limão, o cominho, a páprica defumada e sal. Deixe marinar por 15 minutos.",
                        "Prepare o guacamole: amasse a polpa dos abacates com um garfo. Adicione a cebola roxa, o tomate picado, suco de limão, sal e coentro fresco a gosto. Misture bem e reserve.",
                        "Aqueça uma frigideira em fogo alto com um fio de óleo. Grelhe a carne rapidamente para dourar por fora mantendo a suculência.",
                        "Aqueça as tortillas de milho em outra frigideira seca por 30 segundos de cada lado.",
                        "Monte os tacos adicionando uma porção de carne grelhada no centro de cada tortilla quente.",
                        "Cubra com uma colherada do guacamole, salpique folhas de coentro frescas por cima e sirva com fatias de limão."
                    ]
                },
                {
                    nome: "Chilli com Carne",
                    img: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?w=400",
                    ingredientes: [
                        "500g de carne moída",
                        "1 lata de feijão vermelho cozido",
                        "1 lata de tomate pelado picado",
                        "1 cebola grande e 3 dentes de alho picados",
                        "1 pimentão vermelho cortado em cubos",
                        "1 colher de sopa de pimenta chilli em pó",
                        "1 colher de chá de cominho em pó",
                        "Queijo cheddar ralado para servir"
                    ],
                    preparo: [
                        "Em uma panela grande, aqueça o óleo e doure a cebola e o alho. Adicione o pimentão vermelho e refogue por alguns minutos.",
                        "Adicione a carne moída e frite bem até que perca a cor rosada e fique bem solta.",
                        "Tempere com sal, o cominho e a pimenta chilli em pó, misturando bem para agregar os sabores.",
                        "Adicione os tomates pelados picados junto com o suco da lata. Baixe o fogo, tampe e deixe cozinhar por 20 minutos.",
                        "Adicione o feijão vermelho cozido e escorrido. Deixe cozinhar por mais 10 minutos para apurar o caldo.",
                        "Sirva quente em tigelas acompanhado de queijo cheddar ralado por cima e nachos."
                    ]
                },
                {
                    nome: "Quesadillas de Frango",
                    img: "https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?w=400",
                    ingredientes: [
                        "4 tortillas grandes de trigo",
                        "250g de peito de frango cozido e desfiado",
                        "1/2 pimentão verde e 1/2 cebola em tiras finas",
                        "200g de queijo muçarela ralado grosso",
                        "1 colher de chá de páprica e cominho",
                        "Manteiga para dourar"
                    ],
                    preparo: [
                        "Em uma frigideira, refogue a cebola e o pimentão com azeite. Junte o frango desfiado, a páprica, o cominho e o sal. Misture por 2 minutos e reserve.",
                        "Derreta um pouco de manteiga em uma frigideira limpa em fogo médio.",
                        "Coloque uma tortilla de trigo na frigideira e cubra toda a superfície com uma camada de queijo ralado.",
                        "Adicione o recheio de frango temperado em apenas uma das metades da tortilla.",
                        "Assim que o queijo começar a derreter, dobre a tortilla ao meio formando uma meia-lua.",
                        "Deixe dourar por 2 minutos de cada lado até que fique crocante por fora e o queijo completamente derretido. Corte ao meio e sirva."
                    ]
                },
                {
                    nome: "Enchiladas de Carne",
                    img: "https://images.unsplash.com/photo-1534352956036-cd81e27dd615?w=400",
                    ingredientes: [
                        "6 tortillas de milho ou trigo",
                        "400g de carne moída cozida e temperada",
                        "1 lata de molho de tomate",
                        "1 colher de sopa de chilli em pó",
                        "1 colher de chá de cacau em pó puro",
                        "200g de queijo prato ralado"
                    ],
                    preparo: [
                        "Em uma panela, misture o molho de tomate com o chilli em pó, sal e o cacau em pó (isso dá profundidade típica ao molho mexicano). Ferva por 5 minutos.",
                        "Passe cada tortilla rapidamente em uma frigideira quente com um fio de óleo por 5 segundos de cada lado para amaciar.",
                        "Mergulhe levemente a tortilla no molho preparado, coloque uma porção de carne moída e queijo no centro e enrole como uma panqueca.",
                        "Acomode os rolinhos de tortilla em um refratário, posicionando a emenda para baixo.",
                        "Despeje todo o restante do molho de tomate temperado por cima das tortillas.",
                        "Cubra com bastante queijo ralado e leve ao forno preaquecido a 200°C por 15 minutos até gratinar."
                    ]
                },
                {
                    nome: "Churros Mexicanos",
                    img: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400",
                    ingredientes: [
                        "250ml de água",
                        "2 colheres de sopa de manteiga",
                        "2 colheres de sopa de açúcar",
                        "1 xícara e meia de farinha de trigo peneirada",
                        "2 ovos grandes",
                        "Açúcar e canela em pó para polvilhar",
                        "Doce de leite para acompanhar"
                    ],
                    preparo: [
                        "Em uma panela, junte a água, a manteiga, o açúcar e uma pitada de sal. Leve ao fogo médio até levantar fervura.",
                        "Adicione toda a farinha de trigo de uma só vez. Mexa energicamente com colher de pau até a massa desgrudar da panela e formar uma bola lisa.",
                        "Transfira a massa para uma tigela e deixe amornar por cerca de 5 minutos.",
                        "Adicione os ovos um a um, batendo muito bem após cada adição com a colher de pau até a massa ficar lisa e homogênea novamente.",
                        "Coloque a massa em um saco de confeitar com bico estrela. Modele tiras de massa cortando no tamanho desejado.",
                        "Frite em óleo quente (180°C) até dourar. Escorra em papel absorvente e passe imediatamente na mistura de açúcar e canela. Sirva com doce de leite."
                    ]
                }
            ],
            "França": [
                { 
                    nome: "Croissant Folhado", 
                    img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400",
                    ingredientes: [
                        "500g de farinha de trigo", 
                        "60g de açúcar", 
                        "10g de sal",
                        "10g de fermento biológico seco",
                        "250ml de água bem gelada",
                        "50g de manteiga amolecida",
                        "250g de manteiga sem sal gelada (para folhar)",
                        "1 ovo batido para pincelar"
                    ],
                    preparo: [
                        "Misture a farinha, o açúcar, o sal, o fermento, a água gelada e os 50g de manteiga. Sove a massa por 10 minutos até ficar lisa. Forme um retângulo, embrulhe em plástico e gele por 2 horas.",
                        "Abra os 250g de manteiga gelada entre duas folhas de papel manteiga com um rolo até formar um quadrado liso de 15x15cm. Mantenha na geladeira.",
                        "Abra a massa gelada em um retângulo de 30x15cm. Posicione o quadrado de manteiga no centro e dobre as pontas da massa sobre ele, selando a manteiga lá dentro.",
                        "Abra a massa no sentido do comprimento com o rolo e faça uma dobra em 3 partes (como uma carta). Envolva em plástico e deixe na geladeira por 30 minutos.",
                        "Repita o processo de abrir e dobrar a massa mais duas vezes, respeitando o descanso de 30 minutos na geladeira entre as dobras.",
                        "Abra a massa final bem fina (3mm), corte em triângulos longos e enrole-os partindo da base até a ponta. Deixe crescer por 2 horas, pincele com o ovo batido e asse a 200°C por 20 minutos."
                    ]
                },
                {
                    nome: "Quiche Lorraine",
                    img: "https://www.southernliving.com/thmb/d8MNXCTOhYrCJRRnMJcAmAI-ojE=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/28144_OE_QuicheLorraine_206-5d276f426faa4154ba91b72e225c8d45.jpg",
                    ingredientes: [
                        "200g de farinha de trigo, 100g de manteiga gelada e 1 ovo (massa)",
                        "200g de bacon em cubos",
                        "3 ovos inteiros",
                        "200g de creme de leite fresco",
                        "150g de queijo Gruyère ou Suíço ralado",
                        "Sal, pimenta-do-reino e noz-moscada a gosto"
                    ],
                    preparo: [
                        "Massa: misture a farinha e a manteiga em cubos com as pontas dos dedos até formar uma farofa. Adicione o ovo e junte a massa sem sovar. Gele por 30 minutos.",
                        "Abra a massa, forre uma forma de fundo removível (22cm) e fure o fundo com um garfo. Asse vazia a 180°C por 10 minutos para secar.",
                        "Frite o bacon em cubos até ficar bem crocante, escorra a gordura e espalhe sobre o fundo da massa pré-assada.",
                        "Em uma tigela, bata os 3 ovos com o creme de leite fresco. Tempere com sal, pimenta e uma pitada de noz-moscada.",
                        "Adicione o queijo ralado à mistura líquida e despeje tudo sobre o bacon na forma.",
                        "Asse a quiche a 180°C por 30 a 35 minutos até que o centro fique firme e a superfície dourada."
                    ]
                },
                {
                    nome: "Ratatouille Tradicional",
                    img: "https://www.seara.com.br/wp-content/uploads/2025/09/r0725-ratatouille-tradicional-1200x675-1.webp",
                    ingredientes: [
                        "1 abobrinha italiana",
                        "1 berinjela média",
                        "2 tomates italianos firmes",
                        "1 lata de tomate pelado picado",
                        "1/2 cebola e 2 dentes de alho picados",
                        "Azeite de oliva extra virgem, tomilho e alecrim"
                    ],
                    preparo: [
                        "Para o molho base: refogue a cebola e o alho no azeite. Adicione o tomate pelado picado, tempere com sal e tomilho e cozinhe por 10 minutos. Despeje o molho no fundo de um refratário.",
                        "Corte a abobrinha, a berinjela e os tomates em rodelas bem finas e com espessuras iguais.",
                        "Monte o prato intercalando as rodelas (uma de cada) organizando-as em espiral, do contorno até o centro do refratário, por cima do molho.",
                        "Misture 4 colheres de azeite com alho picado e ervas e pincele por cima de todos os legumes.",
                        "Cubra o refratário com um pedaço de papel manteiga cortado no tamanho exato interno da forma.",
                        "Asse em forno preaquecido a 180°C por cerca de 45 minutos até que os legumes estejam macios."
                    ]
                },
                {
                    nome: "Petit Gâteau",
                    img: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400",
                    ingredientes: [
                        "200g de chocolate meio amargo nobre",
                        "50g de manteiga sem sal",
                        "2 ovos inteiros e 2 gemas",
                        "1/4 xícara de açúcar",
                        "2 colheres de sopa de farinha de trigo peneirada",
                        "Sorvete de creme para acompanhar"
                    ],
                    preparo: [
                        "Derreta o chocolate meio amargo junto com a manteiga no micro-ondas ou em banho-maria até obter um creme liso e reserve.",
                        "Em uma batedeira ou com batedor de arame, bata muito bem os ovos, as gemas e o açúcar até formar um creme fofo e claro.",
                        "Incorpore o chocolate derretido com a manteiga à mistura de ovos de forma delicada.",
                        "Adicione a farinha de trigo peneirada e misture suavemente apenas até a massa ficar homogênea.",
                        "Unte pequenas forminhas de petit gâteau com manteiga e polvilhe cacau em pó. Distribua a massa nas formas.",
                        "Asse em forno muito quente preaquecido a 230°C por exatamente 6 a 8 minutos. As bordas devem estar firmes e o centro mole. Sirva quente com sorvete."
                    ]
                },
                {
                    nome: "Fricassé de Frango",
                    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=400",
                    ingredientes: [
                        "4 filés de peito de frango",
                        "100g de cogumelos Paris frescos fatiados",
                        "1 cebola pequena picada",
                        "50ml de vinho branco seco",
                        "200ml de caldo de galinha e 150ml de creme de leite fresco",
                        "2 colheres de sopa de manteiga, sal e salsinha"
                    ],
                    preparo: [
                        "Em uma frigideira grande, derreta a manteiga e doure os filés de frango dos dois lados até cozinharem por completo. Retire o frango e reserve.",
                        "Na mesma frigideira, adicione a cebola picada e os cogumelos fatiados, refogando até dourarem.",
                        "Despeje o vinho branco seco para deglaçar o fundo da panela, raspando os resíduos com uma colher até o álcool evaporar.",
                        "Adicione o caldo de galinha e deixe reduzir o líquido pela metade em fogo médio.",
                        "Abaixe o fogo, adicione o creme de leite fresco e mexa bem. Retorne os filés de frango para o molho.",
                        "Deixe cozinhar por mais 5 minutos em fogo baixo para o molho encorpar e o frango absorver o sabor. Finalize com salsinha picada."
                    ]
                }
            ]
        };

        const homePage = document.getElementById('home-page');
        const recipesPage = document.getElementById('recipes-page');
        const detailsPage = document.getElementById('details-page');

        // Inicializar os Países na Grid
        function init() {
            const grid = document.getElementById('countries-grid');
            Object.keys(data).forEach(pais => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
    <img src="${bandeiras[pais]}" alt="Bandeira de ${pais}" class="flag">
    <h3>${pais}</h3>
`;
                card.onclick = () => showRecipes(pais);
                grid.appendChild(card);
            });
        }

        // Mostrar a lista de receitas do país selecionado
        function showRecipes(pais) {
            homePage.classList.add('hidden');
            detailsPage.classList.add('hidden');
            recipesPage.classList.remove('hidden');
            
            document.getElementById('country-title').innerText = `Receitas de: ${pais}`;
            const grid = document.getElementById('recipes-grid');
            grid.innerHTML = '';

            data[pais].forEach(receita => {
                const card = document.createElement('div');
                card.className = 'card';
                card.innerHTML = `
                    <img src="${receita.img}" alt="${receita.nome}">
                    <h3>${receita.nome}</h3>
                `;
                card.onclick = () => showDetails(receita, pais);
                grid.appendChild(card);
            });
        }

        // Mostrar a tela detalhada da receita selecionada
        function showDetails(receita, pais) {
            recipesPage.classList.add('hidden');
            detailsPage.classList.remove('hidden');

            document.getElementById('recipe-name').innerText = receita.nome;
            
            const ingList = document.getElementById('ingredients-list');
            ingList.innerHTML = receita.ingredientes.map(i => `<li>${i}</li>`).join('');

            const instList = document.getElementById('instructions-list');
            instList.innerHTML = receita.preparo.map(i => `<li>${i}</li>`).join('');

            document.getElementById('back-to-recipes').onclick = () => showRecipes(pais);
        }

        // Voltar para a tela inicial dos Países
        function showHome() {
            recipesPage.classList.add('hidden');
            detailsPage.classList.add('hidden');
            homePage.classList.remove('hidden');
        }

        init();