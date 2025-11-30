
document.querySelector(".search-btn").addEventListener("click", function () 
{
    let query = document.querySelector(".search-area input").value.trim();

    if (query === "") 
    {
        alert("Please enter something to search.");
    } 
    else 
    {
      // Nothing Here
    }
});


document.querySelector(".category").addEventListener("change", function () 
{
     // Nothing Here
});

document.querySelector(".cart-icon").addEventListener("click", function () 
{
    // Nothing Here
});


document.querySelector(".profile-area a:nth-child(1)").addEventListener("click", function () 
{
     // Nothing Here
});


document.querySelector(".profile-area a:nth-child(2)").addEventListener("click", function () 
{
    // Nothing Here
});


document.querySelectorAll(".book-card").forEach(card => 
{

    card.addEventListener("click", function () 
    {
        // Nothing Here
    });
});


const mainBtn = document.getElementById("mainDropdownBtn");
const mainMenu = document.getElementById("mainDropdownMenu");

mainBtn.addEventListener("click", () => 
{
    mainMenu.style.display =
        mainMenu.style.display === "block" ? "none" : "block";

 
    document.querySelectorAll(".dropdown-submenu").forEach(sub => 
    {
        sub.style.display = "none";
    });
});

document.querySelectorAll(".has-sub").forEach(item => 
{
    const submenuId = item.dataset.sub;
    const submenu = document.getElementById(submenuId);

    item.addEventListener("mouseenter", () => 
    {
        submenu.style.display = "block";
    });

    item.addEventListener("mouseleave", () => 
    {
        setTimeout(() => {
            submenu.style.display = "none";
        }, 300);
    });
});


document.addEventListener("click", (e) => 
{
    if (!e.target.closest(".dropdown")) 
    {
        mainMenu.style.display = "none";
        document.querySelectorAll(".dropdown-submenu").forEach(sub => 
        {
            sub.style.display = "none";
        });
    }
});
