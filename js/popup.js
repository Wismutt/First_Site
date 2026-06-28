$(document).ready(() => {
	$('.portfolio-item').on('click', (e) => {
		e.stopPropagation();
		createPopup(e.currentTarget);
	});

	$('.control-item').on('click', (e) => {
		e.stopPropagation();
		slideTestimonials(e.currentTarget);
	});
});

function createPopup(item) {
	console.log(item);
	const clicked = $(item);
	const src = clicked.data('src');
 	const container = $('<div>', {'class': 'popup-container'});
 	const img = $('<img>', {'class':'popup', 'src': src});
 	container.append(img);
 	$('body').append(container);
 	setTimeout(() => {
 		container.addClass('ready');
 	});
 	img.on('click', () => {
 		container.removeClass('ready');
 		setTimeout(() => {
 			container.remove();
 		}, 250);
 	});
}

function slideTestimonials(item) {
  // передаём HTML в jQuery переменную
  const clicked = $(item);
  // проверяем что страница неактивна
  if (clicked.hasClass('active')) {
    // прекращаем работу программы, если уже активна
    return;
  }
  // получаем номер кнопки
  const index = $('.control-item').index(clicked);
  const width = $('.testimonials-card').outerWidth(true);
  const scroll = width * 2 * index;
  $('.testimonials-inner').css('transform', 'translateX(-'+ scroll +'px)');
  $('.control-item').removeClass('active').eq(index).addClass('active');
  console.log(index);
}