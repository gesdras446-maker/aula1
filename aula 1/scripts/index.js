
      const precoBase = 200;
      const desconto = 0.1;
      const frete = 23;

      const valorDesconto = precoBase * desconto;
      const precoFinal = precoBase - valorDesconto;
      const freteFinal = precoBase - valorDesconto + frete;

      document.getElementById('preco-final').innerText = precoFinal;
      document.getElementById('frete').innerText = freteFinal;