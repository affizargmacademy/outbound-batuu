document.addEventListener('DOMContentLoaded', () => {
    // Generate TOC
    const article = document.querySelector('.article-body');
    if (article) {
        const tocContent = document.querySelector('.toc-content');
        const headings = article.querySelectorAll('h2, h3');
        const ul = document.createElement('ul');

        headings.forEach((heading, index) => {
            const id = `heading-${index}`;
            heading.id = id;
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = `#${id}`;
            a.textContent = heading.textContent;
            a.style.marginLeft = heading.tagName === 'H3' ? '20px' : '0';
            li.appendChild(a);
            ul.appendChild(li);
        });

        if (headings.length > 0) {
            tocContent.appendChild(ul);
        } else {
            document.querySelector('.toc').style.display = 'none';
        }

        // TOC Toggle
        const tocHeader = document.querySelector('.toc h4');
        if (tocHeader) {
            tocHeader.addEventListener('click', () => {
                tocContent.classList.toggle('hidden');
            });
        }
    }

    // Scroll to Top
    const scrollTop = document.querySelector('.scroll-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTop.classList.add('visible');
        } else {
            scrollTop.classList.remove('visible');
        }
    });

    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Share Buttons
    const shareToWA = document.getElementById('share-wa');
    if (shareToWA) {
        shareToWA.addEventListener('click', (e) => {
            e.preventDefault();
            const url = encodeURIComponent(window.location.href);
            const text = encodeURIComponent("Cek artikel menarik ini: " + document.title);
            window.open(`https://wa.me/?text=${text}%20${url}`);
        });
    }

    const shareToFB = document.getElementById('share-fb');
    if (shareToFB) {
        shareToFB.addEventListener('click', (e) => {
            e.preventDefault();
            const url = encodeURIComponent(window.location.href);
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`);
        });
    }
});
