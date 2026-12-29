# Temporada 3: sprites guardados

O jogo ainda não usa nada desta pasta: o `index.html` não carrega estes arquivos.

- `sprites/vermelho`, `azul`, `verde`, `amarela`, `rosa` (.webp): os cinco Rangers da temporada, sem arma na mão.
- `sprites/soldado.webp`: o soldado novo, com o tamanho e os golpes do boneco de massa. Não substitui o boneco de massa.
- `sprites/quadros.json`: onde fica cada quadro e a ordem de cada movimento.

Formato do `quadros.json`, por boneco:

- `f`: lista de quadros `[x, y, largura, altura, dx, dy]`. `x` e `y` são a posição na imagem; `dx` e `dy`, a distância até o ponto dos pés.
- `s`: movimentos. `q` é a ordem dos quadros, `ms` o tempo de cada um e `hit` os momentos em que o golpe acerta.

Desenho em pixel 1:1 com o jogo.
