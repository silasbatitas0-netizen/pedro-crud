function atualizarImagem(num) {
    const img = document.getElementById('atleta-img');
    const formatado = num.toString() + num.toString();
    img.src = `assets/s${formatado}.png`;
    console.log(`Exibindo: assets/s${formatado}.png`);
}

function proximaEtapa(n) {
   
    const inputAtual = document.getElementById(`input-s${n}${n}`);
    if (inputAtual.value.trim() === "") {
        alert("Preencha este campo antes de salvar!");
        return;
    }

    for (let i = 1; i < n; i++) {
        const inputAnterior = document.getElementById(`input-s${i}${i}`);
        if (inputAnterior.value.trim() === "") {
            alert(`Você esqueceu de preencher a etapa ${i}!`);
            inputAnterior.focus();
            return;
        }
    }

   
    if (n === 1) {
        const box = document.getElementById('display-treino');
        box.innerText = "TREINO: " + inputAtual.value;
        box.style.display = "block";
        atualizarImagem(2); 
    } 
    else if (n === 2) {
        const box = document.getElementById('display-km');
        box.innerText = inputAtual.value + " KM";
        box.style.display = "block";
        atualizarImagem(2); 
    }
    else {
        atualizarImagem(n);
    }

  
    const btnSalvar = event.currentTarget;
    const corOriginal = btnSalvar.style.background;
    btnSalvar.style.background = "#00ff00"; 
    btnSalvar.innerText = "SALVO!";
    
    setTimeout(() => {
        btnSalvar.style.background = corOriginal;
        btnSalvar.innerText = "SALVAR";
    }, 1000);
}

function voltarEtapa(n) {
    const input = document.getElementById(`input-s${n}${n}`);
    input.focus();
    
    if (n === 1) {
        atualizarImagem(1);
    } else if (n === 2) {
        atualizarImagem(2);
    } else {
        atualizarImagem(n);
    }
}

function finalizar() {
  
    for (let i = 1; i <= 6; i++) {
        const input = document.getElementById(`input-s${i}${i}`);
        if (input.value.trim() === "") {
            alert(`O campo da etapa ${i} está vazio! Preencha tudo antes de finalizar.`);
            input.focus();
            return;
        }
    }


    atualizarImagem(7);


    document.getElementById('resumo-treino').innerText = document.getElementById('input-s11').value;
    document.getElementById('resumo-km').innerText = document.getElementById('input-s22').value + " KM";
    document.getElementById('resumo-oculos').innerText = document.getElementById('input-s33').value;
    document.getElementById('resumo-relogio').innerText = document.getElementById('input-s44').value;
    document.getElementById('resumo-tenis').innerText = document.getElementById('input-s55').value;
    document.getElementById('resumo-agua').innerText = document.getElementById('input-s66').value;

 
    document.getElementById('relatorio-final').style.display = "block";
    document.getElementById('btn-finalizar').style.display = "none";


    document.getElementById('display-km').style.display = "none";
    document.getElementById('display-treino').style.display = "none";

    console.log("Tarefa Finalizada: SYSTEM ONLINE");
}

function recomecar() {
  
    window.location.reload();
}