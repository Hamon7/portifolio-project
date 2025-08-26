function mostrar(pagina) {
       //esconde todas
      document.querySelectorAll("section").forEach(sec => sec.classList.remove("rodando"));
      // mostra só a escolhida
      document.getElementById(pagina).classList.add("rodando");
    };

