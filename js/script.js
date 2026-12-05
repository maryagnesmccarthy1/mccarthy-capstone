// ChatGPT help with adding Javascript as required for assignment.
// ChatGPT assistance with commenting and explaining
// the professor's JavaScript hamburger navigation code.

console.log("Got Your Goat JavaScript loaded successfully!");

// MOBILE NAVIGATION HAMBURGER
// This function controls the mobile menu on all five pages.

(function () {

    // Identify the hamburger button and navigation links.
    var btn = document.querySelector('.menu-toggle');
    var nav = document.getElementById('primary-nav');

    // Stop the function if either element is missing.
    if (!btn || !nav) return;

    // Open or close the mobile navigation menu.
    // aria-expanded tells screen readers if the menu is open.
    // The menu-open class controls whether the links are visible.
    function setOpen(open) {
        btn.setAttribute('aria-expanded', String(open));
        document.body.classList.toggle('menu-open', open);
    }

    // Clicking the hamburger opens or closes the menu.
    btn.addEventListener('click', function () {
        setOpen(btn.getAttribute('aria-expanded') !== 'true');
    });

    // Selecting a navigation link closes the menu.
    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            setOpen(false);
        });
    });

    // Pressing Escape closes the menu for keyboard users.
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
    });

})();

