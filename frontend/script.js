document.addEventListener('DOMContentLoaded', () => {
  const generateButton = document.getElementById('generateButton');
  const loadingDiv = document.getElementById('loading');
  const resultsDiv = document.getElementById('results');
  const resultContent = document.getElementById('result-content');

  generateButton.addEventListener('click', async () => {
    const productName = document.getElementById('productName').value;
    const productDesc = document.getElementById('productDesc').value;

    if (!productName || !productDesc) {
      alert('Por favor, preencha todos os campos.');
      return;
    }

    loadingDiv.classList.remove('hidden');
    resultsDiv.classList.add('hidden');
    resultContent.innerHTML = ''; 

    try {
      const response = await fetch('http://localhost:3000/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productName, productDesc }),
      });

      if (!response.ok) {
        throw new Error('Falha na requisição ao backend.');
      }

      const data = await response.json();

      const formattedContent = formatResponse(data.content);
      resultContent.innerHTML = formattedContent;

      resultsDiv.classList.remove('hidden');

    } catch (error) {
      console.error('Erro:', error);
      resultContent.innerHTML = '<p class="error">Desculpe, algo deu errado. Tente novamente.</p>';
      resultsDiv.classList.remove('hidden');
    } finally {
      loadingDiv.classList.add('hidden');
    }
  });

  function formatResponse(text) {
    let html = '';
    text = text.replace(/\[INSTAGRAM\]/g, '<h3> Instagram</h3>')
               .replace(/\[TWITTER\]/g, '<h3> Twitter</h3>')
               .replace(/\[EMAIL\]/g, '<h3> E-mail</h3>');

    html = text.replace(/\n/g, '<br>');

    return html;
  }
});