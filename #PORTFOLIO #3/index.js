document.addEventListener("DOMContentLoaded", function () {
    const PopUp = document.querySelector("#popUp");
    const PopUpBTN = document.querySelector("#popBTN");
    const PopUpClose = document.querySelector("#closePopUp");
    const main = document.querySelector("main");
    const html = document.querySelector("html");
    const header = document.querySelector("header");
    const scrollWatcher = document.createElement("div");
    const menuBtn = document.querySelector(".menuBtn");
    const closeMenu = document.querySelector(".closeMenu");


    // ================================================================================

    PopUpBTN.addEventListener("click", function () {
        PopUp.classList.add("active");
        main.classList.add("main_down");
        html.classList.add("noScroll");
    })
    PopUpClose.addEventListener("click", function () {
        PopUp.classList.remove("active");
        main.classList.remove("main_down");
        html.classList.remove("noScroll");
    })

    // ================================================================================

    scrollWatcher.setAttribute("data-scroll-watcher", "");
    header.before(scrollWatcher);
    const handleIntersect = entries => {
        header.classList.toggle("activeHeader", !entries[0].isIntersecting);
    };
    const navObserver = new IntersectionObserver(handleIntersect, {
        rootMargin: "1px 0px 0px 0px"
    });
    navObserver.observe(scrollWatcher);

    // ================================================================================


    const navLinks = document.querySelectorAll("header ul li a");

    const updateNav = (entries, observer) => {
        const matchingIds = entries.filter(e => e.isIntersecting).map(e => `#${e.target.id}`);

        if (matchingIds.length !== 0) {
            const current = matchingIds[0];
            navLinks.forEach(function (link) {
                link.classList.remove("nav-active");
                if (link.getAttribute("href") == current) {
                    link.classList.add("nav-active");
                }
            });
        }
    };

    const options = {
        root: null,
        rootMargin: "10px",
        threshold: 0.66
    }

    const observer = new IntersectionObserver(updateNav, options);
    document.querySelectorAll("*[data-scroll-section]").forEach(el => observer.observe(el));


    // ================================================================================


    var canvas = document.querySelector('canvas'),
        ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    var letters = 'ABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZABCDEFGHIJKLMNOPQRSTUVXYZ';
    letters = letters.split('');
    var fontSize = 10,
        columns = canvas.width / fontSize;
    var drops = [];
    for (var i = 0; i < columns; i++) {
        drops[i] = 1;
    }
    function draw() {
        ctx.fillStyle = 'rgba(0, 0, 0, .1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        for (var i = 0; i < drops.length; i++) {
            var text = letters[Math.floor(Math.random() * letters.length)];
            ctx.fillStyle = '#2E91F9';
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            drops[i]++;
            if (drops[i] * fontSize > canvas.height && Math.random() > .95) {
                drops[i] = 0;
            }
        }
    }
    setInterval(draw, 50);

    // ================================================================================

    const cards = document.querySelectorAll(".hidden");
    const observer2 = new IntersectionObserver(
        entries => {
            entries.forEach(entry => {
                entry.target.classList.toggle("show", entry.isIntersecting);
            });
        },
        {
            threshold: 0.3
        }
    );
    cards.forEach(card => {
        observer2.observe(card);
    });


    // ================================================================================


    menuBtn.addEventListener("click", function () {
        header.classList.toggle("menuOpen");
    })
    closeMenu.addEventListener("click", function () {
        header.classList.toggle("menuOpen");
    })
});
