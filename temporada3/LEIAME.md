# Temporada 3: sprites guardados

Esta pasta guarda os originais; o `index.html` não carrega estes arquivos. A temporada inteira (Nv 1300 a 1800, v166 a v168) já está no jogo com cópias próprias: os 8 mapas, os soldados e chefes deles, a Divatox, os cinco Rangers Turbo, o Ranger Fantasma e o Centurião Azul. Não são usados: o Maligore, guardado para a temporada do Espaço, e as peças citadas abaixo como sem uso.

- `sprites/vermelho`, `azul`, `verde`, `amarela`, `rosa` (.webp): os cinco Rangers da temporada. `arma` é o golpe com a arma de cada um; `azul`, `verde` e `rosa` trazem também `tiro` e `clarao`.
- `sprites/arma_*` (.webp, 96x96): a arma sozinha, para menu, ficha e botão do golpe.
- `sprites/soldado.webp`: o soldado novo, com o tamanho e os golpes do boneco de massa. Não substitui o boneco de massa.
- `sprites/soldado_martelo`, `soldado_lanca`, `soldado_raio` (.webp): variantes do soldado novo, cada uma com arma e golpes próprios. `soco` é o golpe 1 e `chute` o golpe 2. O de raio traz também `tiro` (projétil) e `clarao` (luz na mão).
- `sprites/putra.webp`: o Putra Pod. A cabeça é invenção nossa, porque a foto de referência corta essa parte.
- `sprites/chromite_azul`, `chromite_verde`, `chromite_rosa` (.webp): os Chromites, com bastão, pistola e sabre. `soco` é o golpe 1 e `chute` o golpe 2. O verde traz também `tiro` e `clarao`.
- `sprites/divatox.webp`: a Divatox, chefe final. `soco` é a rajada, `chute` o chute alto e `especial` a chamada do torpedo. Traz também `tiro`, `clarao`, `torpedo` e `explosao`. Pernas, botas e golpes são criação nossa.
- `sprites/elgar.webp`: o Elgar, chefe, com a Espada de Cartas. `soco` é o tiro da espada, `chute` os dois cortes e `especial` a gargalhada antes de sumir. Traz também `tiro`, `clarao` e `cartas`.
- `sprites/rygog.webp`: o Rygog, chefe. `soco` é o laser dos olhos (o raio é desenhado pelo código, não vem no sprite), `chute` o murro e `especial` os dois punhos no chão, que abrem uma onda.
- `sprites/havoc.webp`: o General Havoc, chefe, de bastão. `soco` é o tiro do bastão, `chute` as duas pancadas e `especial` a chamada do Metallosaurus. Traz também `tiro`, `clarao` e `pisao` (a perna gigante, um quadro só, que o código faz cair).
- `sprites/porto.webp`: o Porto, chefe, de escafandro. `soco` são dois tiros da pistola de brinquedo, `chute` a barrigada e `especial` a chamada dos torpedos rasantes (o torpedo é o do `divatox.webp`, girado pelo código). Traz também `tiro` e `clarao`.
- `sprites/maligore.webp`: o Maligore, chefe de lava. `soco` são três bolas de fogo pela boca, `chute` as duas garradas e `especial` as garras no chão que abrem a fenda. Traz também `tiro`, `clarao` e `chama` (a coluna de fogo da fenda).
- `sprites/chromite_sombras.webp`: o Chromite das Sombras, chefe. `soco` são duas rajadas, `chute` o murro com chute alto e `especial` a luz que cria o Ranger Vermelho das Sombras (`cl_surge`, `cl_corre`, `cl_arma`, `cl_some`). Traz também `tiro` e `clarao`.
- O Maligore (`maligore.webp`) está guardado para a temporada do Espaço e não entra na Turbo.
- `sprites/goldgoyle.webp`: o Goldgoyle, chefe. `soco` são três rajadas de energia pela pedra da barriga, `chute` o murro e o gancho, e `especial` a investida (corre do quadro 8 ao 15). Traz também `tiro` e `clarao`.
- `sprites/demon_racer.webp`: o Demon Racer, chefe. `soco` lança a roda em chamas (`tiro`, rola no chão), `chute` são dois murros e um chute, `especial` chama o carro e `carro` é ele dirigindo.
- `sprites/putra_pod_gigante.webp`: o Putra Pod gigante, chefe da Ilha de Muiranthias. `soco` são duas patadas, `chute` é a pancada no chão com onda, `especial` chama os casulos e `casulo` são os 3 quadros dele rachando.
- `sprites/sombra_vermelho`, `sombra_azul`, `sombra_verde`, `sombra_amarela`, `sombra_rosa` (.webp): os Rangers das Sombras, inimigos das Minas de Ouro. São os cinco Turbo em cores escuras, com queda e fim iguais aos dos soldados.
- `sprites/fantasma.webp`: o Ranger Fantasma, especial da temporada. No `especial` ele toca o rubi, some do quadro 5 ao 11 (no 9 o código leva ele para trás do inimigo) e volta com um gancho. `arma` são três tiros; traz também `tiro` e `clarao`. A arma sozinha está em `arma_fantasma.webp`. A forma da arma e os golpes são criação nossa.
- `sprites/centuriao.webp`: o Centurião Azul, aliado. `arma` são dois tiros de pistola e um golpe com ela virada em bastão; no `especial` o primeiro momento de `hit` é o sinal vermelho, que para os inimigos perto, e o segundo é um direto. Traz também `tiro` e `clarao`. A arma sozinha está em `arma_centuriao_pistola.webp` e `arma_centuriao_bastao.webp`. Os golpes são criação nossa.
- `sprites/quadros.json`: onde fica cada quadro e a ordem de cada movimento.

Formato do `quadros.json`, por boneco:

- `f`: lista de quadros `[x, y, largura, altura, dx, dy]`. `x` e `y` são a posição na imagem; `dx` e `dy`, a distância até o ponto dos pés.
- `s`: movimentos. `q` é a ordem dos quadros, `ms` o tempo de cada um e `hit` os momentos em que o golpe acerta.

Desenho em pixel 1:1 com o jogo.

## Mapas

- `mapas/<mapa>.json`: chão, peças e colisão no mesmo formato dos mapas do jogo. `mapas/<mapa>_volta.json`: pontos da volta da caçada, em quadrados. Nenhum está ligado no jogo.
- `mapas/pista_alameda.json`: Pista da Alameda (Nv 1300 a 1360), o autódromo do Demon Racer.
- `mapas/lago_alameda.json`: Lago da Alameda (Nv 1360 a 1420), com o cais do Elgar e o periscópio do submarino.
- `mapas/galeao.json`: Galeão Fantasma (Nv 1420 a 1485), o convés com névoa onde fica o Rygog.
- `mapas/ilha_muiranthias.json`: Ilha de Muiranthias (Nv 1485 a 1550), com o vulcão, o rio de lava e o templo do Putra Pod gigante.
- `mapas/submarino.json`: Submarino da Divatox (Nv 1550 a 1610), aberto por cima, com o trono, as casas de máquinas e o Porto.
- `mapas/minas_ouro.json`: Minas de Ouro (Nv 1610 a 1670), com o monte de ouro, os trilhos e o Chromite das Sombras.
- `mapas/base_havoc.json`: Base Espacial do Havoc (Nv 1670 a 1735), a estação no espaço com a torre, o alvo de pouso e o General Havoc.
- `mapas/camara_poder.json`: Câmara do Poder destruída (Nv 1735 a 1800), a sala dos Rangers em ruínas, onde fica o Goldgoyle.

## Morfador

- `morfador/hud_<cor>.webp` (420x286): chave e morfador lado a lado, na medida do morfador do Zeo.
- `morfador/chave_<cor>.webp` (180x180): a chave sozinha. `morfador/morfador.webp`: o morfador sozinho.
- `morfador/morfa_turbo.js` e `morfador/morfagem.webp`: animação de colocar um Ranger Turbo (2,7 s). `morfaTurbo.desenha(ctx, t, cor, arte, hud)` pinta um quadro; `TROCA` é a hora de trocar o Ranger no mapa.
