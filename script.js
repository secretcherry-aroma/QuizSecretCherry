document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM pronto ✅');
  const btn = document.getElementById('verResultado');
  const ctaButton = document.querySelector('.cta-button');
  if (!btn) {
    console.error('Botão NÃO encontrado: verResultado');
    return;
  }

  btn.addEventListener('click', function() {
    console.log('Botão clicado 👇');
    const q1 = document.querySelector('input[name="q1"]:checked');
    const q2 = document.querySelector('input[name="q2"]:checked');

    if (!q1 || !q2) {
      alert("Por favor, responda todas as perguntas!");
      console.log('Respostas faltando:', { q1: !!q1, q2: !!q2 });
      return;
    }

    let fragrancia;
    let descricao;

    if (q2.value === "intenso") {
      fragrancia = "Seduction";
      descricao = `
        <h3>Seduction: O Poder da Sedução</h3>
        <p>A fragrância Seduction irá deixar seu cheiro maravilhoso e irresistível. Indicado para todos os tipos de pele, a fragrância é projetada para evocar uma sensação de mulher inesquecível, ideal para aquelas que desejam uma presença marcante e memorável. Com suas notas intensas e contrastantes, como o doce da amêndoa e o amargo do café, a fragrância cria uma aura de determinação e autoconfiança. Essa dualidade pode ser interpretada como uma mulher que é tanto doce e suave quanto forte e ousada.</p>
        <div class="fragrancia-info">
          <div class="notas-olfativas">
            <h4>Notas Olfativas</h4>
            <strong>Notas de Saída:</strong>
            <ul>
              <li>Amêndoa</li>
              <li>Café</li>
            </ul>
            <strong>Notas de Coração:</strong>
            <ul>
              <li>Jasmim</li>
              <li>Tuberosa</li>
            </ul>
            <strong>Notas de Fundo:</strong>
            <ul>
              <li>Fava tonka</li>
              <li>Cacau</li>
            </ul>
          </div>
          <img src="seduction.jpg" alt="Fragrância Seduction" class="fragrancia-img">
        </div>
      `;
    } else { // q2.value === "suave"
      fragrancia = "La Désir";
      descricao = `
        <h3>La Désir: Delicadeza e Seriedade</h3>
        <p>La Désir, inspirado na deusa grega, é uma fragrância que combina notas delicadas e sérias. Ideal para todos os tipos de pele, à medida que se desenvolve, revela notas de topo de tangerina verde, proporcionando uma abertura fresca e aquosa, e flor de laranjeira, oferecendo uma essência floral envolvente. As notas de base adicionam uma camada de glamour e elegância à composição, projetada para mulheres que exalam confiança e sofisticação, evocando a beleza intemporal da Grécia Antiga.</p>
        <div class="fragrancia-info">
          <div class="notas-olfativas">
            <h4>Notas Olfativas</h4>
            <strong>Notas de topo:</strong>
            <ul>
              <li>Tangerina verde</li>
              <li>Jasmim aquático</li>
              <li>Flor de gengibre</li>
            </ul>
            <strong>Notas de coração:</strong>
            <ul>
              <li>Baunilha salgada</li>
              <li>Flor de laranjeira</li>
              <li>Peônia</li>
            </ul>
            <strong>Notas de base:</strong>
            <ul>
              <li>Âmbar branco</li>
              <li>Madeira de caxemira</li>
            </ul>
          </div>
          <img src="ladésir.jpg" alt="Fragrância La Désir" class="fragrancia-img">
        </div>
      `;
    }

    const resultadoDiv = document.getElementById('resultado');
    resultadoDiv.style.display = "block";
    resultadoDiv.innerHTML = `<h2>Sua fragrância ideal é: ${fragrancia}</h2>` + descricao;
    console.log('Resultado mostrado:', fragrancia);
    
    ctaButton.style.display = "block"; 
  });
});