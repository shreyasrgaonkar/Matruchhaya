// Highlight active nav link on click
const navLinks = document.querySelectorAll('.main-nav a');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

// Sweet data
const books = [
  {
    img: 'https://images.slurrp.com/prod/recipe_images/transcribe/sweet/Badushah-balushahi.webp?impolicy=slurrp-20210601&width=1200&height=675',
    title: 'Balushahi',
    desc: 'Crispy outside, soft inside, made from flour and ghee, soaked in rich sugar syrup.'
  },
  {
    img: 'https://motheromalvan.com/cdn/shop/files/Shengdana-Ladoo-1.jpg?v=1685715032',
    title: 'Shengdana Ladu',
    desc: 'A crunchy, nutty Maharashtrian sweet made from roasted peanuts and jaggery.'
  },
  {
    img: 'https://cdn.dotpe.in/longtail/store-items/3851923/nF6V9k5I.webp',
    title: 'Bangali Khaja',
    desc: 'A crispy, layered sweet with flour, ghee, and sugar syrup — light and flaky.'
  },
  {
    img: 'https://morbiwalasweets.com/cdn/shop/files/32_7b2a0b49-02d1-4b15-b8a7-5cf24ea06178.png?v=1689460566',
    title: 'Mawa Khava Peda',
    desc: 'A rich, soft sweet made from khoya, sugar, and cardamom — creamy and festive.'
  }
];

const booksGallery = document.getElementById('booksGallery');

books.forEach(book => {
  const div = document.createElement('div');
  div.classList.add('card');
  div.innerHTML = `
    <img src="${book.img}" alt="${book.title}">
    <div class="card-body">
      <h3>${book.title}</h3>
      <p>${book.desc}</p>
    </div>
  `;
  booksGallery.appendChild(div);
});
