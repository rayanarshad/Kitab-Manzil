
const validSearchTerms = 
[
'really good actually',
'looking for alaska',
'five feet apart',
'sin eater',
'the past is rising',
'always to be found',
'searching for her',
'midnight tales',
'sidhartha',
'jonathon livingston seagull a story',
'the little prince',
'the four agreements',
'way of the peacful warrior',
'the kite runner',
'thirteen reasons why',
'message in a bottle',
'the fault in our stars',
'the silent patient',
'cairo',
'junior year bites',
'fire and flourshing',
'bad dreams',
'the subtle art of not giving a f*ck',
'frankenstein',
'dorian gray',
'pride and prejudice',
'mans search for meaning',
'the gelestine prophecy',
'the pilgrimage',
'tueesday with morrie',
'mans search for meaning',
'gone girl',
'the da vinci code',
'shadow and bone',
'a good girl guide to murder',
'where the crawdads sings',
'normal people',
'the kite runner',
'the book theif',
'the night circus',
'one punch man',
'the demon slayer',
'jujutsu kaisen',
'attack on titan',
'chainsaw man',
'tokyo ghoul',
'full metal alchemist',
'my dressup darling',
'onepiece',
'hunter x hunter'

 
];


function isValidSearch(searchTerm) 
{
    searchTerm = searchTerm.toLowerCase().trim();
    
  
    if (searchTerm === '') 
    {
        return true;
    }
    

    for (let term of validSearchTerms) 
    {
        if (term.toLowerCase().includes(searchTerm) || searchTerm.includes(term.toLowerCase())) 
        {
            return true;
        }
    }
    
    return false;
}


function handleSearch(event) 
{
    event.preventDefault();
    
    const searchInput = document.querySelector('.search-bar input') || 
                       document.querySelector('input[type="text"]');
    const searchTerm = searchInput.value;
    
    if (!isValidSearch(searchTerm)) 
    {
       
        sessionStorage.setItem('searchTerm', searchTerm);
       
        window.location.href = 'no-results.html';
    } 
    else 
    {
 
        window.location.href = 'product.html';
    }
}


document.addEventListener('DOMContentLoaded', function() 
{
    

    const searchBtn = document.querySelector('.search-bar button') || 
                     document.querySelector('.search-btn');
    
  
    const searchInput = document.querySelector('.search-bar input') || 
                       document.querySelector('input[type="text"]');
    

    if (searchBtn) 
    {
        searchBtn.addEventListener('click', handleSearch);
    }
    
 
    if (searchInput) 
    {
        searchInput.addEventListener('keypress', function(e) 
        {
            if (e.key === 'Enter') 
            {
                handleSearch(e);
            }
        });
    }
    
  
    if (window.location.pathname.includes('no-results.html')) 
    {
        const searchTerm = sessionStorage.getItem('searchTerm');
        if (searchTerm)
        {
            const searchTermElement = document.querySelector('.search-term');
            if (searchTermElement) 
            {
                searchTermElement.textContent = '"' + searchTerm + '"';
            }
        }
    }
});