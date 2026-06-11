// Underlines and bolds the text of the respective navigation button when the user is on that page.
document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll(".nav-bar-item");
    const logo = document.querySelector(".site-header-logo");

    function removeActiveClass() {
        navLinks.forEach(link => link.classList.remove("active"));
    }

    function setActiveLink(link) {
        removeActiveClass();
        link.classList.add("active");
    }

    function handleHashChange() {
        const hash = window.location.hash;
        const activeLink = document.querySelector(`a[href="${hash}"]`);
        activeLink ? setActiveLink(activeLink) : removeActiveClass();
    }

    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
});
