 const modal = document.getElementById('modal');
        const player = document.getElementById('player');
        const modalTitle = document.getElementById('modal-title');

        function openModal(videoUrl, title){
            // Asegurarse de recibir una URL embebible (YouTube embed). Si el usuario tiene un watch?v= link, convertirlo.
            if(videoUrl && videoUrl.includes('watch?v=')){
                const id = videoUrl.split('watch?v=')[1].split('&')[0];
                videoUrl = 'https://www.youtube.com/embed/' + id + '?autoplay=1';
            } else if(videoUrl && videoUrl.includes('youtube.com/embed')){
                // agregar autoplay
                videoUrl = videoUrl + (videoUrl.includes('?') ? '&autoplay=1' : '?autoplay=1');
            }
            player.src = videoUrl || '';
            modalTitle.textContent = title || 'Reproductor';
            modal.classList.add('show');
            modal.setAttribute('aria-hidden','false');
        }

        function closeModal(){
            modal.classList.remove('show');
            modal.setAttribute('aria-hidden','true');
            // detener el video
            player.src = '';
        }

        // cerrar con Escape o clic fuera del contenido
        window.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeModal(); });
        modal.addEventListener('click', (e) => { if(e.target === modal) closeModal(); });