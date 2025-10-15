// Simple hamburger toggle for mobile
            function handleResize() {
                const menuToggle = document.getElementById('menu-toggle');
                const menuList = document.getElementById('menu-list');
                if (window.innerWidth <= 600) {
                    menuToggle.style.display = 'inline-block';
                    menuList.style.display = 'none';
                } else {
                    menuToggle.style.display = 'none';
                    menuList.style.display = 'flex';
                }
            }
            window.addEventListener('resize', handleResize);
            window.addEventListener('DOMContentLoaded', handleResize);

            document.getElementById('menu-toggle').addEventListener('click', function() {
                const menuList = document.getElementById('menu-list');
                menuList.style.display = menuList.style.display === 'none' ? 'block' : 'none';
            });

    function showSection(sectionId) {
         document.getElementById('confirmationMessage').style.display = 'none'; // Mostra il messaggio
        // Nascondi tutte le sezioni
        const sections = document.querySelectorAll('.sectionControl');
        sections.forEach(section => {
            section.classList.replace('sectionOn','section');
            if(section.id === sectionId){                
                section.classList.replace('section','sectionOn');
            }             
        });

        // Mostra la sezione selezionata
        const selectedSection = document.getElementById(sectionId);
        if (selectedSection) {
            selectedSection.style.display = 'flex;';
        }
    }

    const sections = document.querySelectorAll('.section');
        sections.forEach(section => {
            section.classList.add('sectionControl');
            if(section.id === 'home-section'){
                console.log('home-section found');
                section.classList.replace('section','sectionOn');
            }
        });


    function showMessage(event) {
        event.preventDefault(); // Previene l'invio del modulo
        document.getElementById('confirmationMessage').style.display = 'block'; // Mostra il messaggio
        document.getElementById('contactForm').reset(); // Resetta il modulo
     
    }
