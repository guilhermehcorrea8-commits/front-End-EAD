document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 20,
        behavior: 'smooth'
      });
    }
  });
});

// Mensagem de boas-vindas dinâmica
window.addEventListener('load', () => {
  const apresentacao = document.querySelector('#apresentacao p');
  const horas = new Date().getHours();
  let saudacao;

  if (horas < 12) saudacao = 'Bom dia!';
  else if (horas < 18) saudacao = 'Boa tarde!';
  else saudacao = 'Boa noite!';

  apresentacao.textContent = `${saudacao} Seja bem-vindo ao meu portfólio. Meu nome é [Seu Nome], e sou um desenvolvedor front-end júnior.`;
});