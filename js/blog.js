$(document).ready(() => {
  const data = JSON.parse(jsonData);
  drawCards(data);

  $('.search-do').on('click', () => {
  const search = $('.search-text').val().toLowerCase();
  filter(search, data);
  });

});

function initCardsHandler() {
  $('.blog-tags a').on('click', (e) => {
  e.preventDefault();
  const search = $(e.currentTarget).text().toLowerCase();
  filter(search, data);
  });
}

function drawCards(data) {
  $('.blog-container').html('');
  data.forEach((item, i) => {
    let card = $(cardHtml);
    card.find('.blog-cover').css('background-image', 'url("img/blog/' + item.image + '")');
    card.find('.blog-title h2').text(item.title);
    card.find('.blog-text p').text(item.text);
    card.find('.blog-published-date').text(item.date);

    let tags = '';
    // обходим все теги объекта
    item.tags.forEach((tag, i) => {
      // создаём элемент списка
      tags += '<li><a href="' + tag + '">' + tag + '</a></li>';
    });
    //добавляем все элементы в родительский <ul>
    card.find('.blog-tags ul').html(tags);

    $('.blog-container').append(card);
  });
  initCardsHandler();
}

function filter(value, data) {
  const newData = data.filter((item) => {
    let result = 0;
    result += item.image.toLowerCase().indexOf(value) > -1;
    result += item.title.toLowerCase().indexOf(value) > -1;
    result += item.text.toLowerCase().indexOf(value) > -1;
    result += item.date.toLowerCase().indexOf(value) > -1;
    result += item.tags.filter((tag) => {
      return tag.toLowerCase().indexOf(value) > -1;
    }).length;
    return result > 0;
  })
  drawCards(newData);
}


const jsonData = '[{"image": "blog1.jpg","title": "Как начать свой бизнес с нуля","text": "Открытие собственного бизнеса — это захватывающее путешествие, полное возможностей и вызовов. В этой статье мы расскажем о ключевых шагах, которые помогут вам превратить идею в успешное предприятие. От составления бизнес-плана до привлечения первых клиентов — каждый этап требует внимания и тщательной подготовки.","date": "2 days ago","tags": ["бизнес", "стартап", "финансы"]},{"image": "blog2.jpg","title": "Топ 10 мест для путешествий в 2024 году","text": "Мир полон удивительных мест, которые ждут своих исследователей. В этом году особой популярностью пользуются направления, сочетающие в себе природную красоту и богатую культуру. Мы собрали для вас список самых вдохновляющих мест планеты, которые обязательно стоит посетить.","date": "5 days ago","tags": ["путешествия", "туризм", "отдых", "природа"]},{"image": "blog3.jpg","title": "Здоровое питание: мифы и реальность","text": "Вокруг здорового питания существует множество мифов и заблуждений. Диетологи и нутрициологи развенчивают популярные убеждения о правильном питании. Узнайте, что действительно важно для вашего здоровья, а что является лишь маркетинговым ходом производителей продуктов питания.","date": "1 week ago","tags": ["здоровье", "питание", "диета"]},{"image": "blog4.jpg","title": "Современные технологии в образовании","text": "Цифровая революция кардинально меняет подход к обучению. Онлайн-платформы, искусственный интеллект и виртуальная реальность открывают новые горизонты для студентов и преподавателей. Разбираемся, как современные технологии делают образование более доступным и эффективным для людей по всему миру.","date": "3 weeks ago","tags": ["технологии", "образование", "инновации", "будущее"]}]'
const cardHtml = '<section class="blog-card"><div class="blog-header"><div class="blog-cover"></div></div><div class="blog-body"><div class="blog-title"><h2>Lorem ipsum dolor sit amet, consectetur adipisicing elit</h2></div><div class="blog-text"><p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed eiusm Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris u in reprehenderit in voluptate velit esse cillum dolore eu fugiat par sunt in culpa qui officia deserunt mollit anim id est laborum.</p></div><div class="blog-tags"><ul><li><a href="#">lorem</a></li><li><a href="#">proident</a></li><li><a href="#">amet</a></li><li><a href="#">laborum</a></li></ul></div><div class="blog-footer"><div class="blog-published-date">3 дня назад</div></div></div></section>'
