<script>
    let carrinho = [];
    function adicionarAoCarrinho(produto) {
      carrinho.push(produto);
      atualizarContador();
    }
    function atualizarContador() {
      document.getElementById('contador-carrinho').innerText = carrinho.length;
    }
    function verCarrinho() {
      const lista = document.getElementById('lista-carrinho');
      lista.innerHTML = '';
      carrinho.forEach((item) => {
        const li = document.createElement('li');
        li.textContent = item;
        lista.appendChild(li);
      });
      document.getElementById('carrinho').style.display = 'block';
    }
    function fecharCarrinho() {
      document.getElementById('carrinho').style.display = 'none';
    }
  </script>