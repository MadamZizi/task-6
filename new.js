 const slides = document.querySelectorAll('.slide');
        const prevBtn = document.querySelector('.prev');
        const nextBtn = document.querySelector('.next');
        const currentSpan = document.getElementById('current');
        const totalSpan = document.getElementById('total');
        
        let currentIndex = 0;
        
        totalSpan.textContent = slides.length;
        
        function showSlide(index) {

            slides.forEach(slide => slide.classList.remove('active'));
            
            slides[index].classList.add('active');
            
            currentSpan.textContent = index + 1;
        }
        
        nextBtn.addEventListener('click', function() {
            currentIndex = (currentIndex + 1) % slides.length;
            showSlide(currentIndex);
        });
        
        prevBtn.addEventListener('click', function() {
            currentIndex = (currentIndex - 1 + slides.length) % slides.length;
            showSlide(currentIndex);
        });
        
        showSlide(0);