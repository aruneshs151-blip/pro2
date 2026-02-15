// ===== Recipe Data =====
const recipes = [
    { id:1, title:"Classic Spaghetti Carbonara", time:25, difficulty:"easy", description:"Creamy pasta dish.", category:"pasta" },
    { id:2, title:"Chicken Tikka Masala", time:45, difficulty:"medium", description:"Spiced tomato curry.", category:"curry" },
    { id:3, title:"Homemade Croissants", time:180, difficulty:"hard", description:"Buttery pastries.", category:"baking" },
    { id:4, title:"Greek Salad", time:15, difficulty:"easy", description:"Fresh veggie salad.", category:"salad" },
    { id:5, title:"Beef Wellington", time:120, difficulty:"hard", description:"Beef in pastry.", category:"meat" },
    { id:6, title:"Vegetable Stir Fry", time:20, difficulty:"easy", description:"Quick veggies.", category:"vegetarian" },
    { id:7, title:"Pad Thai", time:30, difficulty:"medium", description:"Thai noodles.", category:"noodles" },
    { id:8, title:"Margherita Pizza", time:60, difficulty:"medium", description:"Classic pizza.", category:"pizza" }
];

// ===== State =====
let currentFilter = "all";
let currentSort = "none";

// ===== DOM =====
const recipeContainer = document.querySelector("#recipe-container");
const filterButtons = document.querySelectorAll("[data-filter]");
const sortButtons = document.querySelectorAll("[data-sort]");

// ===== Create Card =====
const createRecipeCard = (recipe) => `
<div class="recipe-card">
    <h3>${recipe.title}</h3>
    <p>⏱️ ${recipe.time} min</p>
    <p class="difficulty ${recipe.difficulty}">${recipe.difficulty}</p>
    <p>${recipe.description}</p>
</div>`;

// ===== Render =====
const renderRecipes = (data) => {
    recipeContainer.innerHTML = data.map(createRecipeCard).join("");
};

// ===== Filters (PURE) =====
const applyFilter = (data, type) => {
    if (type === "easy") return data.filter(r => r.difficulty === "easy");
    if (type === "medium") return data.filter(r => r.difficulty === "medium");
    if (type === "hard") return data.filter(r => r.difficulty === "hard");
    if (type === "quick") return data.filter(r => r.time < 30);
    return data;
};

// ===== Sort (PURE) =====
const applySort = (data, type) => {
    const copy = [...data];

    if (type === "name")
        return copy.sort((a, b) => a.title.localeCompare(b.title));

    if (type === "time")
        return copy.sort((a, b) => a.time - b.time);

    return copy;
};

// ===== Update Display =====
const updateDisplay = () => {
    let result = applyFilter(recipes, currentFilter);
    result = applySort(result, currentSort);
    renderRecipes(result);
};

// ===== Active Button UI =====
const updateActiveButtons = () => {
    filterButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.filter === currentFilter);
    });

    sortButtons.forEach(btn => {
        btn.classList.toggle("active", btn.dataset.sort === currentSort);
    });
};

// ===== Event Listeners =====
filterButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentFilter = btn.dataset.filter;
        updateActiveButtons();
        updateDisplay();
    });
});

sortButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        currentSort = btn.dataset.sort;
        updateActiveButtons();
        updateDisplay();
    });
});

// ===== Init =====
updateDisplay();
updateActiveButtons();