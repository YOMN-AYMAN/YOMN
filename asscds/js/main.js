AOS.init();

// You can also pass an optional settings object
// below listed default settings
AOS.init({

  // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
  offset: 120, // offset (in px) from the original trigger point
  delay: 0, // values from 0 to 3000, with step 50ms
  duration: 800, // values from 0 to 3000, with step 50ms
  easing: 'ease', // default easing for AOS animations
  once: false, // whether animation should happen only once - while scrolling down
  mirror: false, // whether elements should animate out while scrolling past them
  anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation

});





const parentContainer = document.querySelector('#read-more-container');
parentContainer.addEventListener('click' , event=>{
  const current = event.target;
  const isReadMoreBtn = current.className.includes('read-more-btn');
  if(!isReadMoreBtn) return;
  const currentContent = event.target.parentNode.querySelector('.read-more-content');
  currentContent.classList.toggle('read-more-content--show');
  current.textContent = current.textContent.includes('Show More') ? "Show Less" : "Show More";
})



const parentContainer1 = document.querySelector('.read-more-container1');
parentContainer1.addEventListener('click' , event=>{
  const current = event.target;
  const isReadMoreBtn = current.className.includes('read-more-btn1');
  if(!isReadMoreBtn) return;
  const currentContent1 = event.target.parentNode.querySelector('.read-more-text1');
  currentContent1.classList.toggle('read-more-text1--show');
  current.textContent = current.textContent.includes('Read More...') ? "Read Less..." : "Read More...";
})