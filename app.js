{
const L={ml:'Mercado Livre',sh:'Shopee'},C={ml:'#ffe600',sh:'#ff6a45',az:'#ffffff'};
const U={HS:'https://affiliate.shopee.com.br/offer/product_offer',H:'https://www.mercadolivre.com.br/afiliados/hub',A:'https://lista.mercadolivre.com.br/casa-moveis-decoracao/cozinha/armazenamento-organizacao/organizadores-cozinha/organizadores-armarios/',T:'https://lista.mercadolivre.com.br/casa-moveis-decoracao/cozinha/armazenamento-organizacao/organizadores-cozinha/organizadores-talheres/',K:'https://lista.mercadolivre.com.br/casa-moveis-decoracao/cozinha/',M:'https://lista.mercadolivre.com.br/mop',ME:'https://lista.mercadolivre.com.br/mop-eletrico-limpeza',P:'https://lista.mercadolivre.com.br/potes-de-vidro-para-temperos',PP:'https://lista.mercadolivre.com.br/porta-potes',CB:'https://lista.mercadolivre.com.br/casa-moveis-decoracao/organizacao-casa/organizadores-roupa/cabideiros/',CS:'https://lista.mercadolivre.com.br/caixa-organizadora-sapatos',CG:'https://lista.mercadolivre.com.br/caixas-organizadoras-para-guarda-roupa',CX:'https://lista.mercadolivre.com.br/caixa-organizadora-de-sapatos',S1:'https://achadinhosshop.redevix.com/categoria/black-friday/',S2:'https://appsbygio.com/blog/produtos-mais-vendidos-na-shopee/',S3:'https://mimosdelas.netlify.app/',Z1:'https://www.amazon.com.br/gp/bestsellers/kitchen/17124745011',Z2:'https://www.amazon.com.br/gp/bestsellers/kitchen/17124910011',Z3:'https://www.amazon.com.br/gp/bestsellers/kitchen/17124911011',Z4:'https://www.amazon.com.br/gp/bestsellers/home/17100587011',Z5:'https://www.amazon.com.br/gp/bestsellers/kitchen/17124717011',Z6:'https://www.amazon.com.br/gp/bestsellers/furniture/23691544011',Z7:'https://www.amazon.com.br/gp/bestsellers/kitchen/17124930011',Z8:'https://www.amazon.com.br/gp/bestsellers/hi/17113550011'};
// loja, nome, preço, antigo, nota, volume, v=vendidos a=avaliações, selo, tipo, visual 1-5, irrita, paz, fonte
const BASE=[
['ml','Kit 14 organizadores de gaveta Rebirth',45.9,139.9,4.9,1e4,'v','1º em organizadores de armário','Organização',5,'Abrir a gaveta e não achar nada','Cada coisa no seu lugar','A'],
['ml','Kit 25 organizadores de acrílico Rebirth',72.99,157.55,4.9,1e4,'v','Mais vendido','Organização',5,'Gaveta que virou depósito','Ver tudo de uma vez só','A'],
['ml','Kit 6 organizadores de geladeira Dasv',70.05,98.67,4.8,1e4,'v','2º em organizadores de armário','Cozinha',5,'Verdura esquecida no fundo da geladeira','Geladeira que dá gosto de abrir','A'],
['ml','Kit 10 potes de vidro 370 ml Vitrex',95,null,4.9,1e5,'v','1º em cozinha','Cozinha',4,'Pote manchado e sem tampa','Marmita da semana pronta','K'],
['ml','Porta-talheres inox de pia',27.48,null,4.8,1e4,'v','2º em porta-talheres','Cozinha',4,'Talher molhado espalhado na pia','Pia livre e talher seco','T'],
['ml','Porta-talheres extensível duplo',58.9,119,4.9,1e4,'v','5º em porta-talheres','Cozinha',5,'Garfo misturado com colher','Gaveta que cabe tudo','T'],
['ml','Mop giratório Flash Limp Fit',62.97,null,4.8,1e4,'v','Mais vendido','Limpeza',4,'Torcer pano de chão com a mão','Chão limpo sem molhar a mão','M'],
['ml','Escova elétrica de limpeza 9 em 1',69.99,114.9,4.3,5e3,'v','Mais vendido','Limpeza',5,'Esfregar rejunte de joelhos','Banheiro limpo em pé','ME'],
['ml','Mini mop dobrável',19.9,null,4.3,5e3,'v','','Limpeza',4,'Respingo na pia o dia inteiro','Uma passada e pronto','M'],
['ml','Kit 6 potes de tempero com etiqueta Menvio',39.57,74.67,4.9,null,'v','Mais vendido','Cozinha',5,'Saquinho de tempero aberto no armário','Tempero à vista e bem fechado','P'],
['ml','Porta-temperos giratório com 9 potes',36.96,49.9,4.9,null,'v','Mais vendido','Cozinha',5,'Procurar o orégano com a panela no fogo','Girou, achou','PP'],
['ml','Sapateira com cabideiro arara',47.98,78,null,5e3,'v','1º em cabideiros','Quarto',4,'Cadeira cheia de roupa','Roupa e sapato num canto só','CB'],
['ml','Cabideiro de chão com 9 ganchos Kontuz',32.9,36.9,4.6,5e3,'v','2º em cabideiros','Quarto',4,'Bolsa jogada no sofá','Chegou, pendurou','CB'],
['ml','Sapateira de porta 10 andares Kontuz',37.9,null,4.1,1e4,'v','','Quarto',5,'Tropeçar em sapato na entrada','Porta que guarda os sapatos','CS'],
['ml','4 caixas dobráveis para guarda-roupa',57.9,78.8,4.8,null,'v','Mais vendido','Quarto',5,'Pilha de roupa que desaba','Guarda-roupa em ordem','CG'],
['ml','Kit 5 caixas organizadoras com tampa',69.47,78.95,4.7,4620,'a','Mais vendido','Organização',4,'Tralha à mostra na estante','Tudo guardado e bonito','CX'],
['sh','Jogo de lençol 400 fios com ponto palito',15.9,30,4.9,2e6,'v','Mais vendido','Quarto',3,'Lençol que solta no meio da noite','Cama arrumada de hotel','S1'],
['sh','Saco organizador de cobertor',13.99,30,4.9,3e5,'v','Mais vendido','Quarto',5,'Cobertor tomando o armário inteiro','Espaço de volta no armário','S1'],
['sh','Mini umidificador e aromatizador',16.99,null,4.8,4e5,'v','Mais vendido','Casa',3,'Quarto com ar seco','Casa cheirosa em minutos','S1'],
['sh','Mini processador elétrico',18.99,48.99,4.6,2e5,'v','Mais vendido','Cozinha',5,'Chorar picando cebola','Cebola picada em segundos','S1'],
['sh','Mini aspirador portátil',22.99,99.99,4.6,1e5,'v','Mais vendido','Limpeza',5,'Farelo no sofá e no carro','Sofá limpo num minuto','S1'],
['sh','Percarbonato tira-manchas',16.5,null,null,4e5,'v','Mais vendido','Limpeza',5,'Pano de prato encardido','Pano de prato claro de novo','S3'],
['sh','Sapateira desmontável',18.98,null,4.6,118436,'a','8º entre os mais avaliados','Quarto',5,'Sapato espalhado pela casa','Um lugar para cada par','S2'],
['sh','Porta-escova com dispenser de pasta',16.99,null,4.7,88164,'a','15º entre os mais avaliados','Banheiro',5,'Pasta de dente apertada no meio','Pia do banheiro livre','S2'],
['sh','Tapete de banheiro de secagem rápida',12.49,null,4.7,94926,'a','9º em outubro','Banheiro',4,'Pisar no tapete molhado','Pé seco ao sair do banho','S2'],
['sh','Carrinho organizador com rodinhas',32.99,null,4.8,55016,'a','30º entre os mais avaliados','Organização',5,'Vão inútil ao lado da geladeira','Despensa num vão','S2'],
['sh','Fatiador multifuncional de inox',29.99,null,4.8,62401,'a','24º entre os mais avaliados','Cozinha',4,'Salada que demora para cortar','Legume fatiado igualzinho','S2'],
['az','Organizador de pia compacto Ou Trium',13.99,null,4.8,4538,'a','1º em organizadores de cozinha','Cozinha',5,'Bucha molhada largada na pia','Pia com cara de limpa','Z1'],
['az','Organizador de geladeira com cesto 5 L Ou',39,null,4.6,6063,'a','2º em organizadores de cozinha','Cozinha',5,'Folha murcha em dois dias','Verdura separada e escorrida','Z1'],
['az','Kit 4 organizadores de geladeira House Organizer',89.99,null,4.6,2103,'a','8º em organizadores de cozinha','Cozinha',5,'Geladeira cheia e nada para comer','Cada alimento no seu cesto','Z1'],
['az','Kit 12 potes herméticos Electrolux',89.9,null,4.9,53260,'a','1º em potes para alimentos','Cozinha',4,'Pote que vaza na bolsa','Potes que combinam e fecham','Z2'],
['az','Kit 8 potes herméticos Electrolux',48.37,null,4.8,3221,'a','4º em porta-mantimentos','Cozinha',4,'Pacote preso com prendedor','Mantimento fechado de verdade','Z3'],
['az','Caixa organizadora 18 L tampa de bambu Oikos',64,null,4.6,1604,'a','1º em caixas e cestos','Organização',4,'Caixa feia aparecendo na sala','Organização que decora','Z4'],
['az','Kit 5 caixas organizadoras bege',75.99,null,4.8,443,'a','2º em caixas e cestos','Organização',4,'Prateleira cheia de sacola','Prateleira que respira','Z4'],
['az','Caixa transparente 7,5 L Ordene',27.77,null,4.6,3565,'a','3º em caixas e cestos','Organização',4,'Abrir cinco caixas até achar','Ver o que tem sem abrir','Z4'],
['az','Kit 7 organizadores de gaveta Acrimet',32.41,null,4.7,8646,'a','21º em organização de cozinha','Organização',5,'A gaveta da bagunça','A gaveta que todo mundo quer','Z5'],
['az','Carrinho organizador 3 prateleiras',94.9,null,4.2,2169,'a','1º em carrinhos de cozinha','Organização',4,'Sem bancada para nada','Uma bancada que anda','Z6'],
['az','Kit 2 suportes de esponja em inox',13.9,null,4.7,137,'a','1º em suportes de utensílios','Cozinha',5,'Esponja encharcada na cuba','Esponja seca e fora da pia','Z7'],
['az','Suporte de parede para vassouras',38.9,null,4.8,89,'a','10º em organização para casa','Limpeza',5,'Vassoura que cai toda hora','Área de serviço em ordem','Z8'],
["ml","Porta-temperos giratório com 12 potes de vidro Sólar",42.87,99.9,4.9,10000,"v","Mais vendido","Cozinha",5,"Tempero espalhado em três armários","Tudo num giro só","H",12,0],
["ml","Kit 10 potes com trava 750 ml Ponte Lar",31.99,55.9,4.8,50000,"v","Mais vendido","Cozinha",4,"Sobra de comida em pote de sorvete","Geladeira com pote que combina","H",22,1],
["ml","Dispenser de detergente 3 em 1 inox com porta-esponja",36.77,69.9,4.8,10000,"v","Mais vendido","Cozinha",5,"Detergente e bucha largados na pia","Tudo num lugar só","H",12,0],
["ml","Escorredor de louça inox 2 andares Vyrox",99.99,189.99,4.7,10000,"v","Mais vendido","Cozinha",5,"Louça empilhada em cima do pano","Louça seca e bancada livre","H",12,0],
["ml","Porta-talheres inox 4 divisórias Nany Pink",27.5,39.9,4.8,5000,"v","Mais vendido","Cozinha",4,"Talher pingando na bancada","Cada talher no seu canto","H",12,0],
["ml","Kit 4 organizadores de geladeira 2 L em acrílico",69.84,97.0,4.9,10000,"v","Mais vendido","Cozinha",5,"Geladeira em que nada se acha","Tudo à vista ao abrir","H",16,1],
["ml","Kit 6 potes de vidro para tempero",49.54,68.81,4.8,50000,"v","Mais vendido","Cozinha",4,"Pacotinho de tempero rasgado","Tempero fechado e bonito","H",12,0],
["ml","Kit 12 potes com trava 800 ml Mr. Ogro",34.99,48.9,4.8,10000,"v","Mais vendido","Cozinha",4,"Marmita que vaza na mochila","Marmita fechada de verdade","H",16,1],
["ml","Escorredor de louça suspenso 85 cm Zelvi",164.99,297.86,4.7,5000,"v","Mais vendido","Cozinha",5,"Pia tomada pelo escorredor","A pia inteira de volta","H",18,1],
["ml","Porta-talheres de bambu 4 divisórias",34.93,49.9,4.7,5000,"v","Oferta","Cozinha",4,"Gaveta de talher bagunçada","Gaveta de bambu em ordem","H",12,0],
["ml","Estante para micro-ondas em aço",99.9,137.38,4.6,5000,"v","Mais vendido","Cozinha",5,"Micro-ondas roubando a bancada","Bancada livre para cozinhar","H",16,1],
["ml","Kit 10 organizadores de acrílico para despensa",77.9,119.9,4.8,10000,"v","Mais buscado","Organização",5,"Despensa em que tudo cai","Despensa separada por tipo","H",15,1],
["ml","Kit 6 potes de tempero com tampa de bambu Seiri",39.9,74.67,4.9,10000,"v","Mais vendido","Cozinha",5,"Potes de tempero todos diferentes","Prateleira toda igual","H",12,0],
["ml","Jogo de 14 potes herméticos empilháveis",116.0,199.9,4.9,1000,"v","Mais buscado","Cozinha",5,"Pacote aberto preso com elástico","Mantimento fechado e empilhado","H",19,1],
["ml","Kit 3 dispensers para sabão em pó e amaciante",46.97,155.0,4.8,1000,"v","Mais vendido","Lavanderia",5,"Caixa de sabão molhada e rasgada","Lavanderia com cara de revista","H",20,1],
["ml","Kit 12 utensílios de silicone Aristus",42.99,78.98,4.9,50000,"v","Mais vendido","Cozinha",4,"Colher de metal riscando a panela","Panela sem risco","H",12,0],
["ml","Kit de utensílios de silicone com facas inox",78.99,111.0,4.8,50000,"v","Mais vendido","Cozinha",4,"Utensílio velho e desparelhado","Um conjunto só na bancada","H",16,1],
["ml","Cortador e fatiador de legumes 16 peças",39.77,59.9,4.6,10000,"v","Mais vendido","Cozinha",5,"Meia hora cortando legume","Legume cortado em minutos","H",12,0],
["ml","Coador de café inox reutilizável 103",30.19,59.99,4.7,50000,"v","Mais vendido","Cozinha",4,"Acabou o filtro bem na hora do café","Café sem filtro de papel","H",12,0],
["ml","Jogo de panelas antiaderente 10 peças",195.99,299.0,4.7,100000,"v","Mais vendido","Cozinha",3,"Ovo grudado na frigideira","Comida que solta da panela","H",12,0],
["ml","Escumadeira de arame para fritura 14 cm",19.0,null,4.8,5000,"v","Mais buscado","Cozinha",3,"Pastel escorrendo óleo","Fritura escorrida direito","H",17,1],
["ml","Tapioqueira polvilhador com peneira",27.61,null,4.7,5000,"v","Mais vendido","Cozinha",5,"Goma de tapioca espalhada no fogão","Tapioca lisinha sem sujeira","H",24,1],
["ml","Kit 3 colheres de pau em madeira maciça",29.9,39.9,4.8,1000,"v","Mais buscado","Cozinha",3,"Colher de pau rachada","Colher nova que dura","H",17,1],
["ml","Queijeira com tampa em acrílico 18 cm",36.9,52.9,4.8,1000,"v","Mais vendido","Cozinha",4,"Queijo ressecado na geladeira","Queijo protegido e bonito na mesa","H",17,1],
["ml","Faqueiro Tramontina Búzios 24 peças",75.99,129.99,4.8,50000,"v","Mais vendido","Cozinha",3,"Garfo de um jeito, faca de outro","Mesa posta combinando","H",12,0],
["ml","Kit 4 sacos organizadores para edredom 90 L",55.49,104.6,null,50000,"v","Mais vendido","Quarto",5,"Edredom que não cabe em lugar nenhum","Edredom guardado e sem poeira","H",16,1],
["ml","Kit 2 colmeias de gaveta com 24 divisórias Ciclo",27.5,52.9,4.9,10000,"v","Mais buscado","Quarto",5,"Meia sem par na gaveta","Cada meia na sua casinha","H",12,0],
["ml","Kit 5 colmeias organizadoras de gaveta Stobaza",35.67,42.99,4.8,10000,"v","Mais vendido","Quarto",5,"Gaveta de roupa íntima embolada","Gaveta dobrada e separada","H",32,1],
["ml","Kit 6 sacos para edredom com zíper Nany Pink",61.5,78.9,4.7,10000,"v","Mais vendido","Quarto",5,"Roupa de cama caindo do armário","Tudo com zíper e com alça","H",17,1],
["ml","Kit 4 caixas organizadoras para guarda-roupa",54.0,79.9,4.8,5000,"v","Mais buscado","Quarto",5,"Camiseta que desmonta a pilha","Pilha que não cai mais","H",18,1],
["ml","Kit 2 caixas organizadoras para cobertor Wiki Home",34.92,78.9,4.4,1000,"v","Mais vendido","Quarto",4,"Cobertor em cima do armário","Cobertor numa caixa só","H",16,1],
["ml","Closet aberto com 6 prateleiras Irsina",78.49,129.9,4.7,10000,"v","Oferta","Quarto",5,"Roupa em cima da cadeira","Um closet onde não tinha nada","H",17,1],
["ml","Guarda-roupa dobrável com 8 prateleiras Irsina",99.9,138.0,4.6,10000,"v","Mais vendido","Quarto",5,"Roupa sem lugar para guardar","Guarda-roupa montado no mesmo dia","H",17,1],
["ml","Arara com prateleiras para roupa e sapato Vittak",54.9,78.99,4.5,10000,"v","Mais buscado","Quarto",4,"Bolsa, roupa e sapato pelo quarto","Tudo pendurado num canto","H",17,1],
["ml","Organizador de pendurar com 4 prateleiras",46.06,98.0,4.9,100,"v","Mais compartilhado","Quarto",4,"Vão sobrando no armário","Quatro prateleiras a mais","H",18,1],
["ml","Kit 5 suportes adesivos para banheiro sem furar",48.9,59.99,4.6,10000,"v","Mais vendido","Banheiro",5,"Shampoo no chão do box","Box livre e sem furar parede","H",12,0],
["ml","Kit 2 prateleiras adesivas para box Pétalas Douradas",28.99,49.9,4.8,10000,"v","Mais compartilhado","Banheiro",5,"Frasco caindo na hora do banho","Tudo na altura da mão","H",27,1],
["ml","Conjunto de banheiro 6 peças com bambu Shokki preto",72.9,139.9,4.9,5000,"v","Mais buscado","Banheiro",5,"Banheiro sem nada que combine","Banheiro de hotel em casa","H",16,1],
["ml","Conjunto de banheiro 6 peças com bambu Shokki branco",76.9,129.9,4.9,1000,"v","Mais vendido","Banheiro",5,"Pia do banheiro sem graça","Lavabo pronto para visita","H",16,1],
["ml","Organizador de cosméticos para banheiro",34.78,48.99,4.7,1000,"v","Mais vendido","Banheiro",5,"Creme e perfume tomando a pia","Penteadeira em ordem","H",12,0],
["ml","Porta-maquiagem de 2 andares",33.59,82.9,4.8,1000,"v","Mais vendido","Banheiro",5,"Maquiagem perdida na necessaire","Tudo à vista na hora de se arrumar","H",21,1],
["ml","Kit 3 cestos de bambu com forro Nany Pink",47.9,78.9,4.7,10000,"v","Mais vendido","Organização",4,"Miudeza espalhada pela casa","Cesto bonito que esconde tudo","H",19,1],
["ml","Kit 3 cestos de bambu com forro lavável Sólar",46.77,69.9,4.8,10000,"v","Mais vendido","Organização",4,"Prateleira cheia de coisa solta","Prateleira leve e arrumada","H",12,0],
["ml","Kit 4 cestos dobráveis cinza Ciclo",55.99,99.9,4.9,10000,"v","Mais vendido","Organização",4,"Brinquedo e pano por todo lado","Guardou, acabou a bagunça","H",12,0],
["ml","Nicho de parede 28x40 para banheiro",48.99,69.4,4.9,10000,"v","Oferta","Banheiro",4,"Banheiro sem lugar para nada","Um nicho sem quebrar parede","H",12,0],
["ml","Porta-shampoo de canto com vidro",28.14,35.18,4.8,5000,"v","Viral","Banheiro",4,"Canto do box desperdiçado","O canto virou prateleira","H",16,1],
["ml","Kit 2 prateleiras de vidro para canto",31.9,33.9,4.8,1000,"v","Oferta","Banheiro",4,"Sabonete derretendo no chão","Prateleira limpa e discreta","H",19,1],
["ml","Carrinho organizador estreito com 4 prateleiras Vittak",48.9,58.7,4.7,1000,"v","Oferta","Organização",5,"Vão vazio ao lado da máquina","O vão virou armário","H",12,0],
["ml","Mop giratório 13 litros",155.1,null,4.7,10000,"v","Mais compartilhado","Limpeza",4,"Balde pesado e pano pingando","Chão limpo de pé","H",12,0],
["ml","Suporte inox para vassoura e rodo",29.9,49.9,4.9,10000,"v","Mais vendido","Limpeza",5,"Vassoura atrás da porta","Vassoura na parede, chão livre","H",12,0],
["ml","Escova elétrica 12 em 1 com cabo longo Epsilon",59.99,199.9,4.7,10000,"v","Mais vendido","Limpeza",5,"Dor nas costas para lavar o box","Box limpo sem abaixar","H",12,0],
["ml","Escova elétrica de limpeza DeckCasa",65.98,77.99,4.7,250000,"v","Mais vendido","Limpeza",5,"Rejunte encardido que não sai","Limpeza com bem menos esforço","H",12,0],
["ml","Escova elétrica 5 em 1 giratória",39.51,41.59,4.4,10000,"v","","Limpeza",5,"Gordura presa no fogão","A escova faz a força","H",12,0],
["ml","Limpador de frestas para trilho de janela",19.0,null,4.5,500,"v","","Limpeza",5,"Trilho da janela preto de poeira","Trilho limpo numa passada","H",12,0],
["ml","Varal de chão 3 andares Kontuz",69.9,219.9,4.6,250000,"v","Mais vendido","Lavanderia",4,"Roupa molhada na cadeira","Uma máquina inteira num varal","H",21,1],
["ml","Varal suspenso inox com 40 prendedores",23.49,69.99,4.9,10000,"v","Mais vendido","Lavanderia",5,"Meia e calcinha tomando o varal","Quarenta peças num gancho","H",12,0],
["ml","Varal dobrável com rodinhas Irsina",78.99,129.99,4.6,10000,"v","Mais vendido","Lavanderia",4,"Varal que não sai do lugar","Leva a roupa até o sol","H",17,1],
["ml","Luminária LED com sensor para armário",26.99,38.56,null,10000,"v","Mais vendido","Casa",5,"Armário escuro em que nada se vê","Abriu, acendeu","H",22,1],
["ml","Luminária LED 60 cm com sensor recarregável",34.88,41.1,4.6,10000,"v","Mais vendido","Casa",5,"Bancada escura para cozinhar","Luz na bancada sem fio","H",20,1],
["ml","Abajur LED de mesa sem fio",30.84,33.9,4.9,5000,"v","Mais vendido","Quarto",4,"Luz forte antes de dormir","Luz baixinha sem tomada","H",12,0],
["ml","Abajur LED touch recarregável",34.09,49.99,null,500,"v","Mais buscado","Quarto",4,"Fio de abajur pelo quarto","Um toque e luz de aconchego","H",20,1],
["ml","Refletor solar com sensor de presença",49.9,74.9,4.6,10000,"v","Mais vendido","Casa",4,"Quintal escuro na hora de entrar","Luz que acende sozinha","H",12,0],
["ml","Kit 6 arandelas solares de luz quente",62.78,146.0,null,5000,"v","Mais vendido","Casa",5,"Muro apagado à noite","Área externa de pousada","H",12,0],
["ml","Rolo adesivo de mármore branco 60x300 cm",43.99,93.7,4.8,5000,"v","Mais vendido","Casa",5,"Bancada feia sem verba para obra","Cara de mármore sem quebradeira","H",27,1],
["ml","Manta de sofá 240x180 cm",39.98,null,4.6,10000,"v","Mais vendido","Sala",5,"Sofá manchado que envergonha","Sofá com cara de novo","H",16,1],
["ml","Kit 2 mantas de sofá 220x150 cm",63.99,77.9,4.7,5000,"v","Mais vendido","Sala",4,"Almofada e sofá sem graça","Sala aconchegante em um minuto","H",16,1],
["ml","Protetor de sofá matelado 4 lugares",69.74,99.98,4.5,5000,"v","Mais vendido","Sala",5,"Pelo do pet no sofá","Sofá protegido do pet","H",16,1],
["ml","Manta de sofá gigante 400x180 cm",64.99,78.9,4.7,10000,"v","Mais vendido","Sala",5,"Manta que nunca cobre tudo","O sofá inteiro coberto","H",12,0],
["ml","Capa de sofá 2 lugares de malha com fixador",43.2,54.0,4.7,1000,"v","Viral","Sala",5,"Capa que sai do lugar","Capa que fica presa","H",12,0],
["ml","Jogo de lençol casal 400 fios com elástico",31.39,51.9,null,250000,"v","Mais vendido","Quarto",3,"Lençol áspero e cheio de bolinha","Cama macia de hotel","H",12,0],
["ml","Jogo de lençol queen 400 fios ponto palito",31.99,49.9,4.7,250000,"v","Mais vendido","Quarto",3,"Lençol que escapa do colchão","Cama esticada o dia todo","H",12,0],
["ml","Jogo de lençol solteiro 400 fios ponto palito",27.48,39.99,4.8,10000,"v","Mais vendido","Quarto",3,"Cama de solteiro sem capricho","Cama bem arrumada gastando pouco","H",12,0],
["ml","Kit colcha queen matelada 3 peças Rubi",69.0,78.9,4.7,5000,"v","Viral","Quarto",4,"Cama com cara de bagunça","Quarto pronto em um minuto","H",12,0],
["ml","Lixeira automática 16 L com sensor quadrada",61.73,249.99,4.8,10000,"v","Mais vendido","Cozinha",5,"Abrir a lixeira com a mão suja","A tampa abre sozinha","H",12,0],
["ml","Lixeira automática 12 L com sensor Vittak",67.9,83.9,4.8,10000,"v","Mais vendido","Banheiro",5,"Lixeira aberta no banheiro","Fechada e sem encostar","H",12,0],
["ml","Lixeira com pedal 15 L Iwang",34.55,null,4.8,1000,"v","Mais vendido","Cozinha",4,"Cheiro de lixo na cozinha","Lixo tampado, cozinha sem cheiro","H",12,0],
["ml","Lixeira inox com pedal 5 L Ke-Home",53.99,58.9,4.7,5000,"v","Viral","Banheiro",4,"Cestinho de plástico quebrado","Inox que combina com tudo","H",12,0],
["sh","Porta-frios duplo com fundo removível",14.84,null,null,9000,"m","Mais vendidos do mês","Cozinha",5,"Queijo e presunto ressecados","Frios separados e fresquinhos","HS",13.0,0],
["sh","Dispenser de ovos para geladeira",15.99,null,null,2000,"m","","Cozinha",5,"Bandeja de ovo tomando a geladeira","O próximo ovo rola sozinho","HS",9.0,0],
["sh","Porta-ovos rolante de 4 andares",13.96,null,null,1000,"m","","Cozinha",5,"Ovo quebrado no fundo da geladeira","Trinta ovos num cantinho","HS",10.0,0],
["sh","Kit 4 potes herméticos com tampa de bambu",39.99,null,null,6000,"m","Mais vendidos do mês","Cozinha",5,"Pacote de arroz aberto no armário","Mantimento bonito e fechado","HS",13.0,0],
["sh","Kit 12 potes de marmita 800 ml com trava",40.0,null,null,3000,"m","","Cozinha",4,"Marmita sem tampa que combine","A semana inteira organizada","HS",13.0,0],
["sh","Kit 10 potes herméticos empilháveis Rebirth",79.9,null,null,5000,"m","Mais vendidos do mês","Cozinha",5,"Despensa cheia de pacote solto","Despensa empilhada e fechada","HS",7.0,0],
["sh","Kit de potes de marmita com tampa 350 e 500 ml",21.99,null,null,4000,"m","","Cozinha",4,"Resto de comida em prato coberto","Porção pronta para o freezer","HS",8.0,0],
["sh","Kit de prateleiras adesivas para shampoo em metal",14.27,null,null,3000,"m","","Banheiro",5,"Shampoo em pé na beira do box","Box com tudo no lugar","HS",4.0,0],
["sh","Organizador de sacolas plásticas",8.99,null,null,4000,"m","","Cozinha",5,"A sacola cheia de sacolas","Puxou uma, saiu uma","HS",3.0,0],
["sh","Kit de etiquetas para temperos e mantimentos",11.69,null,null,2000,"m","","Cozinha",4,"Abrir três potes até achar o sal","Cada pote com o nome","HS",3.0,0],
["sh","Estante modular de plástico",40.49,null,null,4000,"m","","Organização",4,"Coisa empilhada no chão","Tudo na prateleira","HS",5.0,0],
["sh","Gancho adesivo transparente para parede",1.89,null,null,3000,"m","","Organização",4,"Medo de furar a parede","Pendurou sem furadeira","HS",3.0,0],
["sh","Kit de sacos a vácuo com bomba elétrica",25.99,null,null,7000,"m","Mais vendidos do mês","Quarto",5,"Edredom que toma o armário","Edredom do tamanho de um livro","HS",13.0,0],
["sh","Kit de sacos a vácuo com bomba manual",16.95,null,null,2000,"m","","Quarto",5,"Mala que não fecha","Roupa sem ar, mala com espaço","HS",10.0,0],
["sh","Kit colmeia para gavetas P, M, G e GG",19.9,null,null,3000,"m","","Quarto",5,"Gaveta que embola de novo","Gaveta dobrada por divisória","HS",13.0,0],
["sh","Colmeia organizadora de gaveta com divisórias",10.9,null,null,1000,"m","","Quarto",5,"Meia perdida toda manhã","Cada par no seu quadradinho","HS",13.0,0],
["sh","Caixa organizadora para cobertor e casaco",15.93,null,null,2000,"m","","Quarto",5,"Cobertor empoeirado no alto do armário","Cobertor guardado e limpo","HS",11.0,0],
["sh","Kit 50 cabides pretos",28.9,null,null,6000,"m","Mais vendidos do mês","Quarto",4,"Cada cabide de um tipo","Armário todo igual","HS",8.0,0],
["sh","Guarda-roupa portátil desmontável",99.99,null,null,3000,"m","","Quarto",5,"Quarto sem armário","Armário pronto sem marceneiro","HS",3.0,0],
["sh","Arara com capa e 4 divisórias",54.9,null,null,1000,"m","","Quarto",4,"Roupa limpa em cima da cama","Roupa coberta e pendurada","HS",4.0,0],
["sh","Kit 7 organizadores em acrílico para gaveta",36.85,null,null,4000,"m","","Organização",5,"Miudeza rolando na gaveta","Gaveta de vitrine","HS",3.0,0],
["sh","Kit 4 rolos de saco de lixo perfumado, 160 unidades",26.99,null,null,10000,"m","Mais vendidos do mês","Limpeza",4,"Lixo do banheiro cheirando","Lixo sem cheiro e sem vazar","HS",18.0,0],
["sh","Saco de lixo lavanda 10 L para pia e banheiro",11.29,null,null,10000,"m","Mais vendidos do mês","Limpeza",4,"Cheiro que sobe da lixeira","Lixeira com cheiro de lavanda","HS",13.0,0],
["sh","Fita de vedação para pia e box",9.98,null,null,5000,"m","Mais vendidos do mês","Banheiro",5,"Canto da pia com mofo","Borda branquinha de novo","HS",3.0,0],
["sh","Tapete de banheiro de secagem rápida antiderrapante",14.99,null,null,8000,"m","Mais vendidos do mês","Banheiro",5,"Tapete que nunca seca","Pisou, secou","HS",4.0,0],
["sh","Kit 2 tapetes macios antiderrapantes 60x40",20.98,null,null,5000,"m","Mais vendidos do mês","Banheiro",4,"Tapete que escorrega","Pé firme ao sair do banho","HS",3.0,0],
["sh","Suporte de papel higiênico com caixa, sem furar",23.49,null,null,1000,"m","","Banheiro",5,"Rolo de papel em cima do vaso","Papel e celular no lugar","HS",8.0,0],
["sh","Esponja de silicone com porta-sabão",10.0,null,null,10000,"m","Mais vendidos do mês","Banheiro",4,"Bucha velha pendurada no box","Banho com espuma e sem mofo","HS",3.0,0],
["sh","Escova de banho para os pés e as costas",11.98,null,null,4000,"m","","Banheiro",4,"Abaixar no box para lavar o pé","Pé limpo sem se abaixar","HS",3.0,0],
["sh","Espuma de limpeza a seco para sofá Zip Clean",14.99,null,null,40000,"m","Mais vendidos do mês","Limpeza",5,"Mancha no sofá que chama atenção","Sofá limpo sem molhar","HS",8.0,0],
["sh","Percarbonato tira-manchas puro",10.0,null,null,50000,"m","Mais vendidos do mês","Limpeza",5,"Roupa branca que amarelou","Branco de volta na lavagem","HS",13.0,0],
["sh","Pastilha para limpar máquina de lavar",8.59,null,null,50000,"m","Mais vendidos do mês","Limpeza",5,"Roupa que sai com cheiro ruim","Máquina limpa por dentro","HS",18.0,0],
["sh","Rodo de silicone para piso e vidro",19.5,null,null,40000,"m","Mais vendidos do mês","Limpeza",5,"Rodo que deixa água para trás","Chão seco numa passada","HS",8.0,0],
["sh","Escova lava-louça com dispenser de sabão",8.99,null,null,7000,"m","Mais vendidos do mês","Cozinha",5,"Mão engordurada na pia","Panela limpa sem encostar","HS",8.0,0],
["sh","Escova removedora de pelos de pet",13.99,null,null,10000,"m","Mais vendidos do mês","Limpeza",5,"Pelo de cachorro na roupa preta","Roupa sem pelo em segundos","HS",13.0,0],
["sh","Kit tira-mofo e limo Saif",33.6,null,null,7000,"m","Mais vendidos do mês","Limpeza",5,"Rejunte preto no box","Box claro sem esfregar tanto","HS",7.0,0],
["sh","Escova elétrica de limpeza 9 em 1 com cabo",67.99,null,null,8000,"m","Mais vendidos do mês","Limpeza",5,"Esfregar azulejo no braço","A escova gira por você","HS",3.0,0],
["sh","Kit limpadores perfumados Coala",28.9,null,null,9000,"m","Mais vendidos do mês","Limpeza",3,"Casa limpa que não cheira a limpa","Casa cheirosa o dia todo","HS",13.0,0],
["sh","Cozedor de ovos elétrico a vapor",29.98,null,null,7000,"m","Mais vendidos do mês","Cozinha",5,"Ovo que racha na panela","Ovo no ponto sem panela","HS",11.0,0],
["sh","Mini mixer elétrico para café e leite",16.95,null,null,10000,"m","Mais vendidos do mês","Cozinha",4,"Café com leite sem espuma","Espuma de cafeteria em casa","HS",7.0,0],
["sh","Mini máquina de waffle",39.89,null,null,5000,"m","Mais vendidos do mês","Cozinha",4,"Café da manhã sempre igual","Waffle pronto em minutos","HS",7.0,0],
["sh","Kit 12 utensílios de silicone para cozinha",34.98,null,null,1000,"m","","Cozinha",4,"Panela riscada pelo garfo","Panela inteira por mais tempo","HS",8.0,0],
["sh","Chaleira elétrica inox 1,8 L",39.99,null,null,10000,"m","Mais vendidos do mês","Cozinha",3,"Esperar a água ferver no fogão","Água quente em minutos","HS",7.0,0],
["sh","Processador elétrico de alimentos 3 L",69.0,null,null,3000,"m","","Cozinha",5,"Mão com cheiro de alho","Tempero picado num toque","HS",8.0,0],
["sh","Manta de sofá luxo em algodão, a partir de 210x140",24.49,null,null,6000,"m","Mais vendidos do mês","Sala",5,"Sofá velho aparecendo na sala","Sofá renovado sem trocar","HS",14.0,0],
["sh","Manta de sofá gigante 300x180 em algodão",49.99,null,null,7000,"m","Mais vendidos do mês","Sala",5,"Capa que não cobre o braço","Três lugares cobertos","HS",13.0,0],
["sh","Manta de sofá king 400x180 em algodão",59.99,null,null,5000,"m","Mais vendidos do mês","Sala",5,"Sofá grande sem manta que sirva","Quatro lugares protegidos","HS",13.0,0],
["sh","Kit 2 mantas de sofá 210x120 em algodão",52.36,null,null,2000,"m","","Sala",4,"Sala sem nenhum aconchego","Sala montada em um minuto","HS",19.0,0],
["sh","Luminária solar de parede 100 LEDs com sensor",22.99,null,null,4000,"m","","Casa",5,"Corredor externo no escuro","Luz sozinha e sem conta","HS",23.0,0],
["sh","Kit 4 luminárias solares de parede",22.59,null,null,3000,"m","","Casa",5,"Muro sem vida à noite","Muro iluminado pelo sol","HS",11.0,0],
["sh","Luminária de teto com ventilador 3 cores",43.99,null,null,10000,"m","Mais vendidos do mês","Casa",5,"Quarto abafado e lâmpada fraca","Luz e vento num bocal só","HS",15.0,0],
["sh","Luz LED com sensor de presença recarregável",16.99,null,null,2000,"m","","Casa",5,"Tatear a parede de madrugada","Passou, acendeu","HS",13.0,0],
["sh","Bastão LED magnético recarregável com controle",23.58,null,null,6000,"m","Mais vendidos do mês","Casa",5,"Armário e bancada sem luz","Luz colada onde precisar","HS",6.0,0],
["sh","Cesto de roupa dobrável grande",13.99,null,null,8000,"m","Mais vendidos do mês","Lavanderia",4,"Roupa suja no chão do banheiro","Roupa no cesto, chão livre","HS",15.0,0],
["sh","Cesto de roupa suja de bambu 72 L",57.99,null,null,4000,"m","","Lavanderia",4,"Cesto feio no banheiro","Cesto que decora","HS",6.0,0],
["sh","Kit 2 sacos para lavar tênis na máquina",33.9,null,null,3000,"m","","Lavanderia",5,"Esfregar tênis no tanque","Tênis limpo na máquina","HS",13.0,0],
["sh","Filtro coletor de pelos para máquina de lavar",9.5,null,null,4000,"m","","Lavanderia",5,"Fiapo grudado na roupa lavada","Roupa que sai sem fiapo","HS",3.0,0],
["sh","Papa-bolinhas elétrico recarregável",21.69,null,null,2000,"m","","Lavanderia",5,"Blusa boa cheia de bolinha","Blusa com cara de nova","HS",3.0,0],
["sh","Pote dosador de sabão em pó 2,5 L",17.88,null,null,4000,"m","","Lavanderia",4,"Sabão empedrado na caixa","Dose certa sem derramar","HS",4.0,0],
["sh","Jogo de lençol 400 fios extra macio com fronhas",14.89,null,null,50000,"m","Mais vendidos do mês","Quarto",3,"Lençol que pinica","Cama macia toda noite","HS",15.0,0],
["sh","Jogo de lençol 400 fios leve com ponto palito",16.9,null,null,20000,"m","Mais vendidos do mês","Quarto",3,"Cama sem graça","Cama arrumada em um minuto","HS",11.0,0],
["sh","Jogo de cama percal 500 fios queen",42.57,null,null,3000,"m","","Quarto",3,"Lençol fino que rasga","Toque de hotel em casa","HS",7.0,0],
["sh","Lixeira automática 12 L com sensor infravermelho",56.98,null,null,10000,"m","Mais vendidos do mês","Cozinha",5,"Tampa da lixeira engordurada","Abriu sem encostar","HS",4.0,0],
["sh","Lixeira inox 5 L com pedal",49.69,null,null,4000,"m","","Banheiro",4,"Lixeirinha aberta no banheiro","Lixo tampado e discreto","HS",13.0,0],
["sh","Lixeira automática 16 L recarregável",67.99,null,null,2000,"m","","Cozinha",5,"Lixo aberto na cozinha","Lixo fechado o tempo todo","HS",8.0,0],
["sh","Lixeira de pia 4 L com tampa click",22.97,null,null,1000,"m","","Cozinha",4,"Casca de fruta na pia","Pia limpa enquanto cozinha","HS",3.0,0]
].map((a,i)=>({id:'b'+(i+1),n:i<39?i+1:i+15,loja:a[0],nome:a[1],preco:a[2],antigo:a[3],nota:a[4],vol:a[5],tv:a[6],selo:a[7],cat:a[8],vis:a[9],irrita:a[10],paz:a[11],fonte:U[a[12]],pc:a[13]||null,ex:a[14]||0}));
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),R=v=>'R$ '+Number(v).toLocaleString('pt-BR',{minimumFractionDigits:2,maximumFractionDigits:2}),N=v=>Number(v).toLocaleString('pt-BR');
const hoje=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const ICO={radar:['Radar','<path d="M12 3a9 9 0 1 0 9 9M12 7a5 5 0 1 0 5 5M12 12l7-7"/>'],criar:['Criar','<rect x="3" y="4" width="13" height="16" rx="3"/><path d="M19 7v10M22 9v6"/>'],linha:['Conteúdo','<path d="M4 6h16M4 12h16M4 18h9"/>'],agente:['Agente','<path d="M4 5h16v11H11l-5 4v-4H4z"/>'],result:['Resultados','<path d="M4 20V11M10 20V5M16 20v-7M21 20H3"/>']};
const EST={topo:'Em cima',centro:'No centro',base:'Embaixo'};
const LK={"54":"https://meli.la/2h1trP7","55":"https://meli.la/1AjGeKb","60":"https://meli.la/2h8txi3","70":"https://meli.la/2xb2Bkz","56":"https://meli.la/1bAiB7o","59":"https://meli.la/2HfUGHR","61":"https://meli.la/2hfmKTq","65":"https://meli.la/1oyoKwV","66":"https://meli.la/19G36n4","68":"https://meli.la/28NtTma","69":"https://meli.la/15GWYXc","71":"https://meli.la/2BrzM7f","72":"https://meli.la/1H3x9VA","79":"https://meli.la/1P654id","80":"https://meli.la/1u833kn","81":"https://meli.la/1nkJrTT","82":"https://meli.la/1vp4zrs","83":"https://meli.la/13uj4yp","85":"https://meli.la/1PYnLSM","89":"https://meli.la/29L1Dgm","90":"https://meli.la/2bkhggt","91":"https://meli.la/26495LF","95":"https://meli.la/2G8CNiP","96":"https://meli.la/2CAubFy","97":"https://meli.la/1bKCELk","98":"https://meli.la/1DFhija","103":"https://meli.la/248wb5M","104":"https://meli.la/12X43eX","105":"https://meli.la/33nRnRq","108":"https://meli.la/1NRDrVa","109":"https://meli.la/1TJpYZS","110":"https://meli.la/2pr3UM9","111":"https://meli.la/1daJdCt","112":"https://meli.la/2NnEqEk","118":"https://meli.la/1k3JwUX","121":"https://meli.la/2ugPyMo","123":"https://meli.la/2RZR7u2","124":"https://meli.la/28f2Eay","125":"https://meli.la/1W22JXt","127":"https://meli.la/2L1u49v","128":"https://meli.la/26aHJN1","131":"https://s.shopee.com.br/8fUuftVQku","132":"https://s.shopee.com.br/8Ks4HHb6DW","134":"https://s.shopee.com.br/7fcNU3i2MI","135":"https://s.shopee.com.br/9KkbT7gR3g","136":"https://s.shopee.com.br/5LEShm0CUn","138":"https://s.shopee.com.br/1qeaXLHvNL","143":"https://s.shopee.com.br/8fUug1O8vd","144":"https://s.shopee.com.br/6L6ztjbYza","145":"https://s.shopee.com.br/8fUug1X0kb","146":"https://s.shopee.com.br/7Ag6tGhBq2","147":"https://s.shopee.com.br/30qXvc1NpH","151":"https://s.shopee.com.br/5frJ6VvYv9","152":"https://s.shopee.com.br/60U9V4Qhto","153":"https://s.shopee.com.br/20y0jifw1g","155":"https://s.shopee.com.br/LpmkeqkSE","157":"https://s.shopee.com.br/6q3GUbWP5m","158":"https://s.shopee.com.br/7pvngRWvZ7","160":"https://s.shopee.com.br/2gDhWvHs3p","161":"https://s.shopee.com.br/7pvngQ2X6x","162":"https://s.shopee.com.br/2qX7jEPcjN","163":"https://s.shopee.com.br/9V41fU4dya","164":"https://s.shopee.com.br/1BOtkAelf8","165":"https://s.shopee.com.br/2BHQw0fqGG","166":"https://s.shopee.com.br/1BOtkAnZE2","167":"https://s.shopee.com.br/AAJiSiK33Y","168":"https://s.shopee.com.br/8poKsGTao4","169":"https://s.shopee.com.br/1BOtkHlDlA","170":"https://s.shopee.com.br/1BOtkHpYGX","175":"https://s.shopee.com.br/3B9y7sfcvI","176":"https://s.shopee.com.br/60U9V5Z6R8","177":"https://s.shopee.com.br/7KzX5XYUmA","178":"https://s.shopee.com.br/A00IGRSoOZ","179":"https://s.shopee.com.br/6VQQ61Wvsv","180":"https://s.shopee.com.br/5Av2VZbwMO","181":"https://s.shopee.com.br/3VmoWVmklj","182":"https://s.shopee.com.br/7fcNUAaoHN","183":"https://s.shopee.com.br/2gDhWyyemV","184":"https://s.shopee.com.br/907l4fM4BQ","186":"https://s.shopee.com.br/9V41faOdCE","190":"https://s.shopee.com.br/115TXwzrWo","191":"https://s.shopee.com.br/115TXx4C34","193":"https://s.shopee.com.br/7Ag6tDdvvf"};
let LX={};const kl=p=>'n'+p.n,meu=p=>LX[kl(p)]||LK[p.n]||'',LOK=/^https:\/\/((www\.)?meli\.la|(www\.)?mercadolivre\.com(\.br)?\/sec|s\.shopee\.com\.br|shope\.ee)\/\S+$/i;
let S={lim:12,tab:'radar',loja:'todas',sel:'',est:'centro',tx:null,chat:[]};
let extra=[],res=[],cfg={com:{},logo:{}},img=[null,null],db=null,ocupado=false;
const cap=n=>window.claude?.use?window.claude.use(n).catch(()=>null):Promise.resolve(null);
const sampleP=cap('sample'),downP=cap('downloads');
const todos=()=>[...BASE,...extra].filter(p=>L[p.loja]).map(p=>({...p,t:temp(p)})).sort((a,b)=>b.t-a.t);
const prontos=()=>todos().filter(meu);
const acha=id=>{const l=prontos();return l.find(p=>p.id===id)||l[0]};
function temp(p){
  const g=[...BASE,...extra].filter(x=>x.loja===p.loja&&x.tv===p.tv&&x.vol).map(x=>Math.log10(x.vol)),mx=Math.max(...g,1);
  const v=!p.vol?.6:g.length<3?.7:Math.min(1,Math.pow(Math.log10(p.vol)/mx,1.6));
  const n=p.nota?Math.max(0,Math.min(1,(p.nota-3.8)/1.1)):.5,c=p.preco>=10&&p.preco<=80?1:p.preco<=120?.6:.3;
  return Math.round(45*v+20*n+15*c+20*(p.vis||3)/5);
}
const chip=l=>`<span class="chip ${l}">${cfg.logo[l]?`<img src="${esc(cfg.logo[l])}" alt="">`:''}${L[l]}</span>`;
const prova=p=>(p.vol?`${p.tv==='a'?'':'+'}${N(p.vol)} ${p.tv==='m'?'vendas por mês':p.tv==='v'?'vendidos':'avaliações'}`:'Sem número de vendas')+(p.nota?` · nota ${String(p.nota).replace('.',',')}`:'');
const oficial=p=>/^https:\/\/([\w-]+\.)*(mercadolivre\.com\.br|shopee\.com\.br|amazon\.com\.br)\//.test(p.fonte||'');
const elet=p=>/processador|aspirador|umidificador|elétrica/i.test(p.nome);
const taxa=p=>p.pc?p.pc:p.loja==='ml'?(cfg.com.ml||(elet(p)?5:12)):cfg.com[p.loja]||null;
const ganho=p=>{const t=taxa(p);return t?`${p.pc?'Comissão':'Comissão estimada'}: ${R(p.preco*t/100)} (${N(t)}%${p.ex?', com ganho extra':''})`:'Comissão: preencha em Resultados'};
const lojaUrl=p=>{const q=encodeURIComponent(p.nome);return meu(p)||(p.loja==='ml'?'https://lista.mercadolivre.com.br/'+encodeURIComponent(p.nome.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w ]/g,'').trim().replace(/ +/g,'-')):'https://shopee.com.br/search?keyword='+q)};
const card=p=>`<article class="card"><div class="hd"><div><h3>${esc(p.nome)}</h3><p class="soft sm">${esc(p.selo||p.cat)}</p></div><span class="dg" title="Temperatura">${p.t}°</span></div><div class="pr">${p.tv==='m'?'<small style="font-size:15px;font-weight:400">a partir de</small> ':''}${R(p.preco)}${p.antigo?`<s>${R(p.antigo)}</s>`:''}</div><p class="sm">${esc(prova(p))}<br><span class="soft">${p.pc?(p.loja==='sh'?'Visto no seu painel de afiliado da Shopee em 22/12':'Visto na sua Central de Afiliados em 22/12'):oficial(p)?'Dado da página da loja':'Dado de site de terceiros: confirme na loja'}<br>${ganho(p)}</span></p><div class="row">${meu(p)?`<button class="pri" data-criar="${p.id}">Criar arte</button><button data-copia="${esc(meu(p))}">Copiar link</button>`:''}<a class="btn" href="${esc(lojaUrl(p))}" target="_blank" rel="noopener">Loja</a>${p.id[0]==='x'?`<button data-del="${p.id}">Tirar</button>`:''}</div>${meu(p)?'':`<form class="flk" data-lk="${kl(p)}"><label>Falta o seu link de comissão<input inputmode="url" autocomplete="off" placeholder="${p.loja==='ml'?'https://meli.la/...':'https://s.shopee.com.br/...'}"></label><button>Salvar link</button></form>`}</article>`;
function aviso(t){$('aviso').hidden=!t;$('aviso').textContent=t||''}
function radar(){
  const v=$('mos').value,T=todos().filter(p=>v==='t'||(v==='f'?!meu(p):meu(p))),h=prontos().filter(p=>S.loja==='todas'||p.loja===S.loja),top=h[0];
  $('hero').innerHTML=top?`<div class="row">${chip(top.loja)}<span class="soft sm">${esc(top.selo||top.cat)}</span></div><div class="temp">${top.t}°<small> de 100</small></div><div><h2>${esc(top.nome)}</h2><p>${R(top.preco)} · ${esc(prova(top))}</p></div><div class="row"><button class="pri" data-criar="${top.id}">Criar arte</button><button data-perg="Por que ${esc(top.nome)} vale a pena e como eu anuncio?">Perguntar ao agente</button></div>`:'';
  $('bars').innerHTML=h.slice(0,6).map(p=>`<button data-criar="${p.id}"><span>${esc(p.nome)}</span><b>${p.t}°</b><i><span style="width:${p.t}%;background:${C[p.loja]}"></span></i></button>`).join('');
  $('lojas').innerHTML=[['todas','Todas'],...Object.entries(L)].map(([k,v])=>`<button data-loja="${k}" class="${S.loja===k?'on':''}" aria-pressed="${S.loja===k}">${v} ${k==='todas'?T.length:T.filter(p=>p.loja===k).length}</button>`).join('');
  const q=$('busca').value.toLowerCase(),c=$('cat').value,o=$('ord').value;
  let F=T.filter(p=>(!q||p.nome.toLowerCase().includes(q)||p.cat.toLowerCase().includes(q))&&(!c||p.cat===c));
  if(o==='p')F.sort((a,b)=>a.preco-b.preco);if(o==='n')F.sort((a,b)=>(b.nota||0)-(a.nota||0));const gr=p=>p.preco*(taxa(p)||0)/100;if(o==='c')F.sort((a,b)=>gr(b)-gr(a));if(o==='pc')F.sort((a,b)=>(taxa(b)||0)-(taxa(a)||0)||b.t-a.t);
  const ks=S.loja==='todas'?Object.keys(L):[S.loja];$('cols').className='cols'+(ks.length===1?' um':'');
  $('cols').innerHTML=ks.map(k=>{const l=F.filter(p=>p.loja===k);return`<div><div class="row">${chip(k)}<span class="soft sm">${l.length} produtos</span></div><div class="lst">${l.slice(0,S.lim).map(card).join('')||'<p class="soft">Nada com esse filtro.</p>'}</div>${l.length>S.lim?`<button data-mais="1" style="margin-top:14px;width:100%">Mostrar mais (${l.length-S.lim})</button>`:''}</div>`}).join('');
}
function cats(){const v=$('cat').value;$('cat').innerHTML='<option value="">Todos</option>'+[...new Set(todos().map(p=>p.cat))].sort().map(c=>`<option>${esc(c)}</option>`).join('');$('cat').value=v}
// artes
const F='-apple-system,BlinkMacSystemFont,"Helvetica Neue",Inter,Arial,sans-serif';
function cobre(x,im,X,Y,W,H,z=1){const e=Math.max(W/im.width,H/im.height)*z,w=im.width*e,h=im.height*e;x.save();x.beginPath();x.rect(X,Y,W,H);x.clip();x.drawImage(im,X+(W-w)/2,Y+(H-h)/2,w,h);x.restore()}
function quebra(x,t,w){const o=[];let l='';for(const p of String(t).split(' ')){if(l&&x.measureText(l+' '+p).width>w){o.push(l);l=p}else l=l?l+' '+p:p}if(l)o.push(l);return o}
function txt(x,t,X,Y,w,s,cor,peso=700,al='left'){x.font=`${peso} ${s}px ${F}`;x.fillStyle=cor;x.textAlign=al;x.textBaseline='top';const l=quebra(x,t,w);l.forEach((a,i)=>x.fillText(a,X,Y+i*s*1.12));return l.length*s*1.12}
function alt(x,t,w,s,p=700){x.font=`${p} ${s}px ${F}`;return quebra(x,t,w).length*s*1.12}
const LA=new Path2D('M578 0 553 207 580 285 553 362 578 570H771L736 285L771 0ZM624 285Q609 194 567 126Q525 59 461 22Q397 -16 317 -16Q233 -16 170 22Q106 60 70 128Q34 195 34 285Q34 375 70 442Q106 510 170 548Q233 586 317 586Q397 586 461 548Q525 511 568 444Q610 377 624 285ZM222 285Q222 239 241 204Q260 168 294 148Q327 127 371 127Q415 127 454 148Q494 168 524 204Q554 239 569 285Q554 331 524 366Q494 402 454 422Q415 443 371 443Q327 443 294 422Q260 402 241 366Q222 331 222 285Z');
function marca(x,X,Y,w,cor){const k=w/1074;x.save();x.fillStyle=cor;x.translate(X-w/2-(34)*k,Y+586*k);x.scale(k,-k);x.fill(LA);x.beginPath();x.arc(958,134,150,0,7);x.fill();x.restore()}
const LG=new Image();LG.onload=()=>artes();LG.src='fotos/logo.png';
function logo(x,X,Y,w){if(LG.naturalWidth){const h=w*LG.naturalHeight/LG.naturalWidth;x.drawImage(LG,X-w/2,Y-h/2,w,h)}else marca(x,X,Y-90,190,'#fff')}
function slide(x,W,H,i,z=1){
  const p=acha(S.sel),t=S.tx,alto=H>1500;x.clearRect(0,0,W,H);
  if(i===2){const m=H/2;x.fillStyle='#0a0a0a';x.fillRect(0,0,W,H);logo(x,W/2,m-110,W*.58);txt(x,p.nome,W/2,m+210,W-240,50,'#fff',500,'center');return}
  const a=t['t'+i],b=t['s'+i],im=img[i];
  if(im)cobre(x,im,0,0,W,H,z);else{x.fillStyle=i?'#8b9a94':'#8f7f76';x.fillRect(0,0,W,H);txt(x,i?'foto do produto na fila da IA':'foto do problema na fila da IA',W/2,alto?H-560:(S.est==='base'?120:H-150),W-160,34,'rgba(255,255,255,.75)',400,'center')}
  const s=78,h1=alt(x,a,W-180,s,500),h=h1+(b?alt(x,b,W-240,42,400)+20:0),y=S.est==='topo'?(alto?300:120):S.est==='base'?H-h-(alto?460:130):(H-h)/2;
  if(im){x.fillStyle='rgba(0,0,0,.2)';x.fillRect(0,0,W,H)}x.shadowColor='rgba(0,0,0,.45)';x.shadowBlur=26;
  txt(x,a,W/2,y,W-180,s,'#fff',500,'center');if(b)txt(x,b,W/2,y+h1+20,W-240,42,'#fff',400,'center');x.shadowBlur=0;x.shadowColor='transparent'
}
let ped={};
function estado(p){const ok=FT.has(p.n),q=ped['p'+p.n];$('fst').textContent=ok?'Fotos prontas, geradas pelo agente de IA.':q?'Pedido recebido. O agente de IA está gerando as fotos deste produto, e elas entram aqui sozinhas.':'Este produto está na fila do agente de IA. Peça para passar na frente.';$('gerar').hidden=ok||!!q;$('baixar').disabled=$('grava').disabled=!ok}
const padrao=p=>({t0:'isso te irrita',s0:'',t1:'isso te traz paz',s1:'',leg:`${p.irrita}.\n\n${p.paz}, com ${p.nome.charAt(0).toLowerCase()+p.nome.slice(1)}.\n\nO link está no perfil.`});
function escolhe(id){S.sel=id;S.tx=padrao(acha(id));img=[null,null];campos();fotos(S.sel)}
const FT=new Set(window.FOTOS||[]),temArte=()=>img[0]&&img[1];
function fotos(id){const p=acha(id);estado(p);if(!FT.has(p.n))return;for(const i of[0,1]){const m=new Image();m.onload=()=>{if(S.sel===p.id&&!img[i]){img[i]=m;artes()}};m.src=`fotos/${p.n}-${i}.jpg`}}
function campos(){for(const k of['t0','s0','t1','s1','leg'])$(k).value=S.tx[k];$('prod').innerHTML=prontos().sort((a,b)=>FT.has(b.n)-FT.has(a.n)).map(p=>`<option value="${p.id}">${FT.has(p.n)?'Pronto · ':'Na fila · '}${p.t}° · ${L[p.loja]} · ${esc(p.nome)}</option>`).join('');S.sel=acha(S.sel).id;$('prod').value=S.sel;$('mlk').value=meu(acha(S.sel));$('sty').innerHTML=Object.entries(EST).map(([k,v])=>`<button data-est="${k}" class="${S.est===k?'on':''}" aria-pressed="${S.est===k}">${v}</button>`).join('');artes()}
function artes(){for(const i of[0,1,2])slide($('c'+i).getContext('2d'),1080,1350,i);quadro(1)}
const DUR=9;let anim=0;
function quadro(t){const x=$('vid').getContext('2d'),W=1080,H=1920;const A=3.2,B=6.8,D=.35;
  if(t<A)return slide(x,W,H,0,1+t*.03);if(t>=B)return slide(x,W,H,2);
  slide(x,W,H,1,1.12-(t-A)*.025);
  if(t<A+D){const k=1-Math.pow(1-(t-A)/D,3),o=quadro.o||(quadro.o=Object.assign(document.createElement('canvas'),{width:W,height:H}));slide(o.getContext('2d'),W,H,0,1.1);x.drawImage(o,0,-H*k)}
}
function toca(fim){cancelAnimationFrame(anim);const t0=performance.now();const f=n=>{const t=(n-t0)/1000;quadro(Math.min(t,DUR));if(t<DUR)anim=requestAnimationFrame(f);else fim?.()};anim=requestAnimationFrame(f)}
const nomeArq=()=>acha(S.sel).nome.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,40).replace(/-$/,'');
async function salva(f,d){const w=await downP;if(!w)throw Error('off');await w.save({filename:f,data:d})}
async function grava(){
  const st=$('vst');if(!window.MediaRecorder||!$('vid').captureStream){st.textContent='Este navegador não gera vídeo. Abra o painel no Chrome do MacBook.';return}
  const m=['video/mp4;codecs=avc1.640028','video/mp4','video/webm;codecs=vp9','video/webm'].find(t=>MediaRecorder.isTypeSupported(t));
  const b=[],r=new MediaRecorder($('vid').captureStream(30),{mimeType:m,videoBitsPerSecond:9e6});r.ondataavailable=e=>e.data.size&&b.push(e.data);
  $('grava').disabled=true;st.textContent='Gerando. Deixe esta tela aberta por 9 segundos.';
  r.onstop=async()=>{$('grava').disabled=false;const ext=m.includes('mp4')?'mp4':'webm';try{await salva(nomeArq()+'.'+ext,new Blob(b,{type:m.split(';')[0]}));st.textContent=ext==='mp4'?'Vídeo pronto.':'Vídeo pronto em WebM. Para postar, converta para MP4 ou gere em um Chrome atualizado.'}catch{st.textContent='O vídeo não foi salvo. Tente de novo.'}};
  r.start();toca(()=>r.stop());
}
// agente
const ERR=e=>e?.code==='rate_limited'?'Muitos pedidos seguidos. Espere um pouco e tente de novo.':e?.code==='not_granted'?'O agente precisa da sua permissão para usar o Claude.':'Não consegui responder agora. Tente de novo.';
const ctx=()=>'Você é o agente do Radar de Achados, o painel do perfil Achados My Home, de achados para casa (público: donas de casa brasileiras) com links de afiliado do Mercado Livre e da Shopee. Todos os produtos da lista já têm o link de comissão do dono do perfil. Responda em português do Brasil, curto e prático, em texto simples, sem markdown e sem emojis. Estilo: minimalista, foco no produto, formato "isso aqui te irrita" na primeira foto e "isso te traz paz" na segunda, frase branca e minimalista escrita na própria imagem. Não invente vendas, preços, testes nem depoimentos: use só a lista. Personagem ou texto nunca diz que comprou ou testou. Produtos (achado|loja|nome|preço|prova|temperatura):\n'+prontos().map(p=>[p.n,L[p.loja],p.nome,R(p.preco),prova(p),p.t].join('|')).join('\n');
function chat(){$('chat').innerHTML=(S.chat.length?S.chat:[{role:'assistant',content:'Eu conheço todos os produtos do radar. Me peça o que anunciar, um texto, um roteiro ou uma semana de conteúdo.'}]).map(m=>`<div class="msg ${m.role==='user'?'u':'a'}">${esc(m.content)}</div>`).join('')}
async function pergunta(q){
  if(ocupado||!q.trim())return;ir('agente');ocupado=true;S.chat.push({role:'user',content:q},{role:'assistant',content:'Pensando...'});chat();const m=S.chat[S.chat.length-1];
  try{const s=await sampleP;if(!s)throw{code:'not_granted'};const h=S.chat.slice(0,-1).slice(-9);while(h[0].role!=='user')h.shift();h[0]={role:'user',content:ctx()+'\n\nPedido: '+h[0].content};
    const r=await s(h,{cache:false,onText:({text})=>{m.content=text;$('chat').lastElementChild.textContent=text}});m.content=r.text}catch(e){m.content=ERR(e)}
  ocupado=false;chat();
}
async function sugere(){const b=$('sug');b.disabled=true;b.textContent='Escrevendo...';try{const s=await sampleP;if(!s)throw{code:'not_granted'};const p=acha(S.sel);const r=await s.json(ctx()+`\n\nCrie uma versão nova para o produto ${p.nome}. Devolva só JSON: {"t0":"frase curta do problema em minúsculas, até 32 letras, no espírito de: isso aqui te irrita","s0":"","t1":"frase curta da solução em minúsculas, até 32 letras, no espírito de: isso te traz paz","s1":"","leg":"legenda curta com quebras de linha, terminando em: O link está no perfil. Publi: link de afiliado."}`,{cache:false});for(const k of['t0','s0','t1','s1','leg'])if(typeof r?.[k]==='string')S.tx[k]=r[k].slice(0,k==='leg'?700:70);campos()}catch(e){aviso(ERR(e))}b.disabled=false;b.textContent='Sugerir textos com IA'}
async function minera(){
  const b=$('minerar');b.disabled=true;b.textContent='Minerando...';aviso('Procurando produtos de casa que já vendem no Mercado Livre e na Shopee. Pode levar um ou dois minutos.');
  try{const s=await sampleP;if(!s)throw{code:'not_granted'};if(!(await s.limits?.())?.webSearch)throw Error('sem busca');
    const r=await s.json('Pesquise na web produtos de CASA (cozinha, limpeza, organização, quarto, banheiro) entre os mais vendidos agora no Brasil no Mercado Livre e na Shopee. Quero até 8 produtos, 4 por loja, que sejam baratos e fáceis de mostrar em duas fotos: problema e solução. Use somente dados que apareçam nos resultados. Não repita: '+todos().map(p=>p.nome).join('; ')+'. Devolva só um JSON, lista de objetos: {"loja":"ml|sh","nome":"curto","preco":numero,"antigo":numero ou null,"nota":numero ou null,"vol":numero ou null,"tv":"v se vendidos, a se avaliações","selo":"posição no ranking ou vazio","cat":"Cozinha|Limpeza|Organização|Quarto|Banheiro|Casa","vis":1 a 5,"irrita":"o problema, até 45 letras","paz":"a solução, até 45 letras","fonte":"URL https da página onde viu o dado"}. Sem preço ou sem fonte, não inclua.',{webSearch:true,cache:false});
    let n=Math.max(...todos().map(p=>p.n)),k=0;const num=v=>v!=null&&Number.isFinite(+v)&&+v>0?+v:null;
    for(const o of(Array.isArray(r)?r:[]).slice(0,9)){if(!L[o?.loja]||!num(o.preco)||!o.nome||!/^https:\/\//.test(o.fonte||''))continue;if(todos().some(p=>p.nome.toLowerCase()===String(o.nome).toLowerCase()))continue;
      const p={id:'x'+Date.now()+k,n:++n,loja:o.loja,nome:String(o.nome).slice(0,80),preco:num(o.preco),antigo:num(o.antigo),nota:num(o.nota)&&o.nota<=5?+o.nota:null,vol:num(o.vol),tv:o.tv==='a'?'a':'v',selo:String(o.selo||'').slice(0,60),cat:String(o.cat||'Casa').slice(0,20),vis:Math.min(5,Math.max(1,num(o.vis)||3)),irrita:String(o.irrita||'').slice(0,60),paz:String(o.paz||'').slice(0,60),fonte:String(o.fonte),dia:hoje()};k++;extra.push(p);if(db)await db.collection('produtos').doc(p.id).set(p)}
    if(k)$('mos').value='f';cats();radar();campos();aviso(k?`${k} produtos novos. Eles entram em "Falta o link": coloque o seu link de comissão para liberar a arte.`:'A busca não trouxe produto novo com preço e fonte. Tente de novo mais tarde.')
  }catch(e){aviso(e?.message==='sem busca'?'A busca na web não está disponível aqui. Me peça a mineração na conversa com o Claude.':ERR(e))}
  b.disabled=false;b.textContent='Minerar agora';
}
function ideias(){$('ideias').innerHTML=prontos().filter(p=>p.irrita&&p.paz).slice(0,9).map(p=>`<article class="card"><div class="row">${chip(p.loja)}<span class="soft sm">${p.t}°</span></div><div class="par"><p>Isso te irrita<br><span style="font-weight:400">${esc(p.irrita)}</span></p><p>Isso te traz paz<br><span style="font-weight:400">${esc(p.paz)}</span></p></div><p class="sm">${esc(p.nome)}</p><button data-criar="${p.id}">Montar</button></article>`).join('')}
// resultados
let vds=[],sinc=null;
function result(){
  const mes=hoje().slice(0,7),M=res.filter(r=>r.dia.startsWith(mes)),s=k=>M.reduce((a,r)=>a+(+r[k]||0),0),c=s('com'),v=s('vendas');
  $('kp').innerHTML=[['Comissão no mês',R(c)],['Da meta de R$ 20.000',(c/200).toLocaleString('pt-BR',{maximumFractionDigits:1})+'%'],['Vendas',N(v)],['Cliques',N(s('cliques'))]].map(a=>`<div class="g"><b>${a[1]}</b><span class="soft sm">${a[0]}</span></div>`).join('');
  $('sinc').textContent=sinc?`Mercado Livre lido em ${new Date(sinc.ultima).toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})}${sinc.erro?'. Última leitura falhou: '+sinc.erro:''}`:window.__SITE?'As vendas ficam só na sua versão particular, dentro do Claude.':'Aguardando a primeira leitura.';
  $('vds').innerHTML=[...vds].sort((a,b)=>a.dia<b.dia?1:-1).slice(0,40).map(x=>`<div class="lg"><span>${esc(x.produto)}<br><span class="soft sm">${esc(String(x.dia).split('-').reverse().join('/'))} · ${esc(L[x.loja]||x.loja)}${x.status?' · '+esc(x.status):''} · venda de ${R(x.valor)}</span></span><b style="white-space:nowrap">${R(x.ganho)}</b></div>`).join('')||'<p class="soft">Nenhuma venda registrada até agora. Assim que o Mercado Livre mostrar uma, ela aparece aqui.</p>';
  const D=[...Array(14)].map((_,i)=>{const d=new Date();d.setDate(d.getDate()-13+i);return hoje(d)}),q=(d,l)=>res.filter(r=>r.dia===d&&r.loja===l).reduce((a,r)=>a+(+r.com||0),0),mx=Math.max(...D.map(d=>q(d,'ml')+q(d,'sh')),1);
  $('graf').innerHTML=res.length?`<div class="dias">${D.map(d=>`<div>${Object.keys(L).filter(l=>q(d,l)).map(l=>`<span title="${L[l]}: ${R(q(d,l))}" style="height:${q(d,l)/mx*150}px;background:${C[l]}"></span>`).join('')}${+d.slice(8)}</div>`).join('')}</div><div class="row" style="margin-top:12px">${Object.keys(L).map(chip).join('')}</div>`:'<p class="soft">Ainda não há vendas anotadas. O gráfico aparece com o primeiro lançamento.</p>';
  $('logs').innerHTML=res.filter(r=>!r.auto||r.vendas||r.cliques||r.com).sort((a,b)=>b.dia<a.dia?-1:1).slice(0,30).map(r=>`<div class="lg"><span>${r.dia.split('-').reverse().join('/')} · ${L[r.loja]}<br><span class="soft sm">${N(r.vendas||0)} vendas · ${N(r.cliques||0)} cliques</span></span><span class="row"><b>${R(r.com)}</b>${r.auto?'<span class="soft sm">automático</span>':`<button data-dr="${esc(r.id)}">Apagar</button>`}</span></div>`).join('')||'<p class="soft">Nenhum lançamento.</p>';
}
function ajustes(){$('aj').innerHTML=Object.keys(L).map(l=>`<div class="card">${chip(l)}<label>Comissão média (%)<input type="number" id="cm-${l}" data-cm="${l}" min="0" max="50" step="0.1" value="${esc(cfg.com[l]||'')}" placeholder="${l==='ml'?'Padrão: 12, eletro 5':'Ver no painel'}"></label><label>Logo<input type="file" id="lg-${l}" data-lg="${l}" accept="image/*"></label></div>`).join('')}
async function guardaCfg(){if(db)try{await db.doc('config/lojas').set(cfg)}catch{aviso('Não consegui salvar o ajuste.')}}
const leImg=f=>new Promise((o,e)=>{const i=new Image(),u=URL.createObjectURL(f);i.onload=()=>o(i);i.onerror=e;i.src=u});
const copia=async(t,b)=>{const a=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copiado'}catch{b.textContent='Selecione e copie'}setTimeout(()=>b.textContent=a,1600)};
function ir(t){S.tab=t;for(const k in ICO)$('v-'+k).hidden=k!==t;$('nav').innerHTML=Object.entries(ICO).map(([k,[n,i]])=>`<button data-tab="${k}" class="${k===t?'on':''}" ${k===t?'aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>${n}</button>`).join('');if(t==='linha')ideias();if(t==='result')result();if(t==='criar')artes()}
function start(d){
  if(d?.tab)S={...S,...d};S.tx||=padrao(acha(S.sel));cats();radar();campos();fotos(S.sel);chat();ajustes();$('rd').value=hoje();
  $('atalhos').innerHTML=['Quais 5 produtos eu anuncio hoje?','Monte 7 dias de conteúdo','Escreva 5 ganchos para produtos da Shopee'].map(q=>`<button data-perg="${q}">${q}</button>`).join('');ir(S.tab);
  document.addEventListener('click',async e=>{const b=e.target.closest('button');if(!b)return;const a=b.dataset;
    if(a.tab){ir(a.tab);scrollTo(0,0)}if(a.loja){S.loja=a.loja;S.lim=12;radar()}if(a.copia)copia(a.copia,b);if(a.mais){S.lim+=24;radar()}if(a.criar){escolhe(a.criar);ir('criar');scrollTo(0,0)}if(a.perg)pergunta(a.perg);if(a.est){S.est=a.est;campos()}
    if(a.del){extra=extra.filter(p=>p.id!==a.del);if(S.sel===a.del)escolhe('');radar();campos();if(db)db.collection('produtos').doc(a.del).delete().catch(()=>aviso('Não consegui apagar.'))}
    if(a.dr){res=res.filter(r=>r.id!==a.dr);result();if(db)db.collection('resultados').doc(a.dr).delete().catch(()=>aviso('Não consegui apagar.'))}});
  for(const i of['busca','cat','ord','mos'])$(i).addEventListener('input',()=>{S.lim=12;radar()});
  $('cpmlk').onclick=e=>copia($('mlk').value,e.target);
  document.addEventListener('submit',async e=>{const k=e.target.dataset?.lk;if(!k)return;e.preventDefault();const l=e.target.querySelector('input').value.trim();if(!LOK.test(l)){aviso('Esse não parece um link de comissão. No Mercado Livre ele começa com https://meli.la/ e na Shopee com https://s.shopee.com.br/');scrollTo({top:0,behavior:'smooth'});return}LX[k]=l;radar();campos();ideias();aviso('Link salvo. O produto já pode virar arte.');try{if(!db)throw 0;await db.collection('links').doc(k).set({k,link:l})}catch{aviso('O link vale só até fechar a página: não consegui salvar.')}});
  for(const k of['t0','s0','t1','s1','leg'])$(k).addEventListener('input',()=>{S.tx[k]=$(k).value;if(k!=='leg')artes()});
  $('ia').onchange=artes;$('prod').onchange=e=>escolhe(e.target.value);
  $('gerar').onclick=async()=>{const p=acha(S.sel),k='p'+p.n;ped[k]={id:k,n:p.n,nome:p.nome,irrita:p.irrita,paz:p.paz,link:meu(p),dia:hoje(),feito:false};estado(p);try{if(!db)throw 0;await db.collection('pedidos').doc(k).set(ped[k])}catch{delete ped[k];estado(p);aviso('Não consegui mandar o pedido para o agente. Tente de novo.')}};
  $('sug').onclick=sugere;$('minerar').onclick=minera;$('play').onclick=()=>toca();$('grava').onclick=grava;
  $('cpleg').onclick=e=>copia($('leg').value,e.target);$('cpmuse').onclick=e=>copia($('muse').value,e.target);
  $('baixar').onclick=async()=>{if(!temArte()){aviso('O agente de IA ainda está gerando as fotos deste produto.');scrollTo({top:0,behavior:'smooth'});return}const b=$('baixar');b.disabled=true;try{for(const i of[0,1,2]){const x=await new Promise(r=>$('c'+i).toBlob(r,'image/png'));await salva(`${nomeArq()}-${i+1}.png`,x)}}catch{aviso('As artes não foram salvas. Tente de novo ou abra no computador.')}b.disabled=false};
  $('fchat').onsubmit=e=>{e.preventDefault();const q=$('q').value;if(ocupado)return;$('q').value='';pergunta(q)};
  $('fres').onsubmit=async e=>{e.preventDefault();const r={id:'r'+Date.now(),dia:$('rd').value,loja:$('rl').value,cliques:+$('rc').value||0,vendas:+$('rv').value||0,com:+$('rr').value||0};res.push(r);result();for(const i of['rc','rv','rr'])$(i).value='';try{if(!db)throw 0;await db.collection('resultados').doc(r.id).set(r)}catch{aviso('Sem conexão com a sua conta: esse lançamento não ficou salvo.')}};
  $('aj').addEventListener('change',async e=>{const a=e.target.dataset;if(a.cm){cfg.com[a.cm]=+e.target.value||null;radar();guardaCfg()}if(a.lg&&e.target.files[0]){try{const i=await leImg(e.target.files[0]),k=Math.min(1,56/i.height,180/i.width),c=Object.assign(document.createElement('canvas'),{width:Math.max(1,i.width*k|0),height:Math.max(1,i.height*k|0)});c.getContext('2d').drawImage(i,0,0,c.width,c.height);cfg.logo[a.lg]=c.toDataURL('image/png');ajustes();radar();guardaCfg()}catch{aviso('Não consegui abrir essa logo.')}}});
  cap('db').then(async d=>{if(!d)return;db=d;try{const c=await d.doc('config/lojas').get();if(c.exists){const x=c.data();cfg={com:{...x.com},logo:{...x.logo}};ajustes();radar()}}catch{}
    d.collection('produtos').onSnapshot(s=>{extra=s.docs.map(x=>x.data()).filter(x=>!BASE.some(b=>b.nome.toLowerCase()===String(x.nome).toLowerCase()));cats();radar();if(S.tab!=='criar')campos()},()=>{});
    d.collection('links').onSnapshot(s=>{LX=Object.fromEntries(s.docs.map(x=>x.data()).filter(x=>LOK.test(x.link||'')).map(x=>[x.k,x.link]));radar();if(S.tab!=='criar')campos()},()=>{});
    d.collection('pedidos').onSnapshot(s=>{ped=Object.fromEntries(s.docs.map(x=>x.data()).filter(x=>!x.feito).map(x=>[x.id,x]));estado(acha(S.sel))},()=>{});
    d.collection('vendas').onSnapshot(s=>{vds=s.docs.map(x=>x.data());result()},()=>{});
    d.collection('sincronia').onSnapshot(s=>{sinc=s.docs.map(x=>x.data()).find(x=>x.id==='ml')||null;result()},()=>{});
    d.collection('resultados').onSnapshot(s=>{res=s.docs.map(x=>x.data());result()},()=>{})});
  window.claude?.hot?.snapshot(()=>S);
}
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});
}
