window.onload = function() {
	const menuList = document.querySelectorAll('.menu-element');
	menuList.forEach(function(element) {
	  element.addEventListener('click', function(event) {
	    
	    const elementLink = element.dataset.link;
	    if (elementLink) {
	    	event.preventDefault();
	    	document.getElementById(elementLink).scrollIntoView({ behavior: 'smooth'});
	    }
	  });
	});
}