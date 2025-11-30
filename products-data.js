
const productsData = 
{
    'book1': 
    {
        title: 'Really Good Actually',
        author: 'Monica Hesley',
        price: '$9.00',
        description: 'A magical fable about following your dreams and listening to your heart.',
        rating: '4.8',
        reviews: '234',
        image: 'book1.png'
    },
    'book2': 
    {
        title: 'Looking For Alaska',
        author: 'John Green',
        price: '$9.00',
        description: 'A haunting journey of love, loss, and the search for meaning.',
        rating: '4.9',
        reviews: '567',
        image: 'book2.png'
    },
    'book3': 
    {
        title: 'Five Feet Apart',
        author: 'Rachael Lippincott',
        price: '$9.00',
        description: 'A tender love story bound by distance, hope, and survival.',
        rating: '4.7',
        reviews: '892',
        image: 'book3.png'
    },
    'book4': 
    {

        title: 'Sin Eater',
        author: 'Megan Campisi',
        price: '$9.00',
        description: 'A forbidden outcast uncovers deadly secrets in a world where sins have a price.',
        rating: '4.8',
        reviews: '445',
        image: 'book4.png'
    },
    'book5': 
    {
        title: 'The Past Is Rising',
        author: 'Kathryn Bywaters',
        price: '$9.00',
        description: 'When buried secrets resurface, the past threatens to rewrite everything.',
        rating: '4.6',
        reviews: '678',
        image: 'book5.png'
    },
    'book6': 
    {
        title: 'Always To Be Found',
        author: 'J.S Gazzaille',
        price: '$9.00',
        description: 'A young wizard discovers his magical heritage on his 11th birthday.',
        rating: '5.0',
        reviews: '1234',
        image: 'book6.png'
    },
    'book7': 
    {
        title: 'Searching For Her',
        author: 'Jackson Clear',
        price: '$8.00',
        description: 'What if the search for love became an obsession that pushed you over the edge into madness?.',
        rating: '5.0',
        reviews: '1',
        image: 'book7.png'
    },
    'book8': 
    {
        title: 'Midnight Tales',
        author: 'Kahlil Gibrah',
        price: '$9.00',
        description: 'A collection of spine-tingling stories that will keep you up at night.',
        rating: '4.5',
        reviews: '89',
        image: 'book8.png'
    },
    'book9': 
    {
        title: 'Sidhartha',
        author: 'Herman Hesse',
        price: '$9.00',
        description: 'A spiritual journey of self-discovery seeking peace beyond worldly illusions.',
        rating: '4.6',
        reviews: '678',
        image: 'book9.png'
    },
    'book10': 
    {
        title: 'Jonathon Livingston Seagull A Story',
        author: 'Richard Bach',
        price: '$9.00',
        description: 'A soaring tale of breaking limits and discovering the freedom to be yourself.',
        rating: '4.6',
        reviews: '678',
        image: 'book10.png'
    },
    'book11': 
    {
        title: 'The Little Prince',
        author: 'Antoine de Saint-Exupéry',
        price: '$9.00',
        description: 'A timeless tale revealing the truth about love, innocence, and what really matters.',
        rating: '4.6',
        reviews: '678',
        image: 'book11.png'
    },
    'book12': 
    {
        title: 'The Four Agreements',
        author: ' Don Miguel Ruiz',
        price: '$9.00',
        description: 'Four simple principles for transforming your life with clarity and inner freedom.',
        rating: '4.6',
        reviews: '678',
        image: 'book12.png'
    },
    'book13': 
    {
        title: 'Way Of The Peacful Warrior',
        author: 'Dan Millman',
        price: '$9.00',
        description: 'A journey blending wisdom and adventure to discover the warrior within.',
        rating: '4.6',
        reviews: '678',
        image: 'book13.png'
    },
    'book14': 
    {
        title: 'The kite Runner',
        author: 'Khaled Hosseini',
        price: '$9.00',
        description: 'A powerful story of friendship, betrayal, and the lifelong search for redemption.',
        rating: '4.6',
        reviews: '678',
        image: 'book16.png'
    },
    'book15': 
    {
        title: 'Thirteen Reasons Why',
        author: 'Jay Asher',
        price: '$9.00',
        description: 'A gripping unraveling of secrets, guilt, and the echoes our actions leave behind.',
        rating: '4.6',
        reviews: '678',
        image: 'book14.png'
    },
    'book16': 
    {
        title: 'Message In A bottle',
        author: 'Nicholas Sparks',
        price: '$9.00',
        description: 'A love discovered through a letter, carrying hope across oceans and hearts.',
        rating: '4.6',
        reviews: '678',
        image: 'book15.png'
    },
    'book17': 
    {
        title: 'The Fault In Our Stars',
        author: 'John Green',
        price: '$9.00',
        description: 'A heartbreaking yet hopeful love story shaped by courage, loss, and destiny.',
        rating: '4.6',
        reviews: '678',
        image: 'book17.png'
    },
    'book18': 
    {
        title: 'The Silent Patient',
        author: 'Alex Michaelides',
        price: '$9.00',
        description: 'A chilling mystery where a womans silence becomes the key to a shocking truth.',
        rating: '4.6',
        reviews: '678',
        image: 'book18.png'
    },
    'book19': 
    {
        title: 'Cairo',
        author: 'Kolton Lane',
        price: '$9.00',
        description: 'A calm, steady presence who always finds the right path.',
        rating: '4.6',
        reviews: '678',
        image: 'book19.png'
    },
    'book20': 
    {
        title: 'Junior Year Bites',
        author: 'Annie Lisenby',
        price: '$9.00',
        description: 'A chaotic, funny dive into surviving school, friendships, and growing up—one year at a time.',
        rating: '4.6',
        reviews: '678',
        image: 'book20.png'
    },
    'book21': 
    {
        title: 'Fire And Flourshing',
        author: 'Kasi Wilson',
        price: '$9.00',
        description: 'A powerful call to rise, rebuild, and thrive through faith and perseverance.',
        rating: '4.6',
        reviews: '678',
        image: 'book21.png'
    },
    'book22': 
    {
        title: 'Bad Dreams',
        author: 'Jenry Noa',
        price: '$9.00',
        description: 'A haunting tale where nightmares blur into reality and nothing feels safe anymore.',
        rating: '4.6',
        reviews: '678',
        image: 'book22.png'
    },
    'book23': 
    {
        title: 'The Subtle Art of Not Giving A F*ck',
        author: 'Mark Manson',
        price: '$9.00',
        description: 'A blunt, refreshing guide to caring less about the noise and more about what truly matters.',
        rating: '4.6',
        reviews: '678',
        image: 'book23.png'
    },
    'book24': 
    {
        title: 'Frankenstein',
        author: 'Marry Shelleys',
        price: '$9.00',
        description: 'A dark tale of creation, ambition, and the monster born from human desire.',
        rating: '4.6',
        reviews: '678',
        image: 'book24.png'
    },
    'book25': 
    {
        title: 'Dorian Gray',
        author: 'Oscar Wilde',
        price: '$9.00',
        description: 'A dazzling descent into vanity, temptation, and the soul’s ultimate corruption.',
        rating: '4.6',
        reviews: '678',
        image: 'book25.png'
    },
    'book26': 
    {
        title: 'Pride And Prejudice',
        author: 'Jane Austen',
        price: '$9.00',
        description: 'A witty romance where pride clashes with prejudice on the road to true love..',
        rating: '4.6',
        reviews: '678',
        image: 'book26.png'
    },
    'book27': 
    {
        title: 'Mans Search For Meaning',
        author: 'Viktor E. Frankl',
        price: '$9.00',
        description: 'A profound journey revealing how purpose and hope can sustain us through even the darkest suffering.',
        rating: '4.6',
        reviews: '678',
        image: 'book27.png'
    },
    'book28': 
    {
        title: 'The Gelestine Prophecy',
        author: 'James Refield',
        price: '$9.00',
        description: 'A spiritual quest where every step reveals a lesson about courage, faith, and self-discovery.',
        rating: '4.6',
        reviews: '678',
        image: 'book28.png'
    },
    'book29': 
    {
        title: 'The Pilgrimage',
        author: 'Paulo Coehlo',
        price: '$9.00',
        description: 'A spiritual quest where every step reveals a lesson about courage, faith, and self-discovery..',
        rating: '4.6',
        reviews: '678',
        image: 'book29.png'
    },
    'book30': 
    {
        title: 'Tueesday With Morrie',
        author: 'Mitch Albom',
        price: '$9.00',
        description: 'A heartfelt lesson-filled journey about life, love, and what truly matters—one Tuesday at a time.',
        rating: '4.6',
        reviews: '678',
        image: 'book30.png'
    },
    'ed1': 
    {
        title: 'Mans Search For Meaning',
        author: 'Viktor E. Frankl',
        price: '$9.00',
        description: 'A profound journey revealing how purpose and hope can sustain us through even the darkest suffering.',
        rating: '4.6',
        reviews: '678',
        image: 'ed1.png'
    },
    'ed2': 
    {
        title: 'Gone Girl',
        author: 'Gillian Flynn',
        price: '$9.00',
        description: 'A twisted, gripping thriller where a perfect marriage unravels into deadly deception.',
        rating: '4.6',
        reviews: '678',
        image: 'ed2.png'
    },
    'ed3': 
    {
        title: 'The Da Vinci Code',
        author: 'Dan Brown',
        price: '$9.00',
        description: 'A fast-paced puzzle of secrets, symbols, and a conspiracy hidden in plain sight..',
        rating: '4.6',
        reviews: '678',
        image: 'ed3.png'
    },
    'ed4': 
    {
        title: 'Shadown And Bone',
        author: 'Leigh Bardugo',
        price: '$9.00',
        description: 'A young soldier discovers a power that could save—or shatter—a world consumed by darkness.',
        rating: '4.6',
        reviews: '678',
        image: 'ed4.png'
    },
    'ed5': 
    {
        title: 'A Good Girl Guide To Murder',
        author: 'Holly Jackson',
        price: '$9.00',
        description: 'A smart teen investigator digs into a closed case, uncovering secrets that someone desperately wants to keep buried.',
        rating: '4.6',
        reviews: '678',
        image: 'ed5.png'
    },
    'ed6': 
    {
        title: 'Where The Crawdads Sings',
        author: 'Delia Owens',
        price: '$9.00',
        description: 'A haunting blend of mystery and loneliness where nature shelters a girl accused of murder.',
        rating: '4.6',
        reviews: '678',
        image: 'ed6.png'
    },
    'ed7': 
    {
        title: 'Normal People',
        author: 'Sally Rooney',
        price: '$9.00',
        description: 'A tender, complicated love story exploring how two people can be perfect together yet struggle to stay connected.',
        rating: '4.6',
        reviews: '678',
        image: 'ed7.png'
    },
    'ed8': 
    {
        title: 'The Kite Runner',
        author: 'Khaled Hosseini',
        price: '$9.00',
        description: 'A powerful story of friendship, betrayal, and the lifelong search for redemption..',
        rating: '4.6',
        reviews: '678',
        image: 'ed8.png'
    },
    'ed9': 
    {
        title: 'The Book Theif',
        author: 'Markus Zusak',
        price: '$9.00',
        description: 'A moving story of a girl who steals books to survive the horrors of war and keep hope alive.',
        rating: '4.6',
        reviews: '678',
        image: 'ed9.png'
    },
    'ed10': 
    {
        title: 'The Night Circus',
        author: 'Erin Morgenstern',
        price: '$9.00',
        description: 'A moving story of a girl who steals books to survive the horrors of war and keep hope alive.',
        rating: '4.6',
        reviews: '678',
        image: 'ed10.png'
    },
    'mg1': 
    {
        title: 'One Punch Man',
        author: 'One',
        price: '$9.00',
        description: 'A bored hero who can defeat anyone with one punch searches for a challenge worthy of his power.',
        rating: '4.6',
        reviews: '678',
        image: 'mg1.png'
    },
    'mg2': 
    {
        title: 'The Demon Slayer',
        author: 'Koyoharu Gotouge',
        price: '$9.00',
        description: 'A determined boy battles demons to save his sister and avenge his family..',
        rating: '4.6',
        reviews: '678',
        image: 'mg2.png'
    },
    'mg3': 
    {
        title: 'Jujutsu Kaisen',
        author: 'Gege Akutami',
        price: '$9.00',
        description: 'A cursed-powered fight to protect humanity as dark forces rise from the shadows.',
        rating: '4.6',
        reviews: '678',
        image: 'mg3.png'
    },
    'mg4': 
    {
        title: 'Attack On Titan',
        author: 'Hajime Isayama',
        price: '$9.00',
        description: 'A brutal fight for survival against towering giants hiding terrifying truths about the world.',
        rating: '4.6',
        reviews: '678',
        image: 'mg4.png'
    },
    'mg5': 
    {
        title: 'Chainsaw Man',
        author: 'Tatsuki Fujimoto',
        price: '$9.00',
        description: 'A chaotic, bloody ride where a boy fused with a chainsaw devil fights monsters while chasing a real reason to live.',
        rating: '4.6',
        reviews: '678',
        image: 'mg5.png'
    },
    'mg6': 
    {
        title: 'Tokyo Ghoul',
        author: 'Sui Ishida',
        price: '$9.00',
        description: 'A college student transformed into a half-ghoul struggles between hunger, humanity, and survival in a dark divided world.',
        rating: '4.6',
        reviews: '678',
        image: 'mg6.png'
    },
    'mg7': 
    {
        title: 'Full Metal Alchemist',
        author: 'Hiromu Arakawa',
        price: '$9.00',
        description: 'Two brothers risk everything in a quest to restore what they lost, uncovering the true cost of alchemy.',
        rating: '4.6',
        reviews: '678',
        image: 'mg7.png'
    },
    'mg8': 
    {
        title: 'My Dressup Darling',
        author: 'Shinichi Fukuda',
        price: '$9.00',
        description: 'A shy crafter and a bold cosplayer find confidence and connection through shared creativity.',
        rating: '4.6',
        reviews: '678',
        image: 'mg8.png'
    },
    'mg9': 
    {
        title: 'ONEPIECE',
        author: 'Eiichiro Oda',
        price: '$9.00',
        description: 'A wild ocean adventure chasing the world’s greatest treasure and the freedom to dream without limits.',
        rating: '4.6',
        reviews: '678',
        image: 'mg9.png'
    },
    'mg10': 
    {
        title: 'Hunter X Hunter',
        author: 'Yoshihiro Togashi',
        price: '$9.00',
        description: 'A young boys quest to find his father leads him into a world of danger, adventure, and unforgettable bonds',
        rating: '4.6',
        reviews: '678',
        image: 'mg10.png'
    },
    


};


function getProductId() 
{
    const urlParams = new URLSearchParams(window.location.search);
    return urlParams.get('id');
}


function loadProductDetails() 
{
    const productId = getProductId();
    
    if (!productId || !productsData[productId]) 
    {
        

        return;
    }
    
    const product = productsData[productId];
    
  
    document.title = `${product.title} - ${product.author} | Kitab Manzil`;
    
    
    const bookImage = document.querySelector('.book-image img');
    if (bookImage) 
    {
        bookImage.src = product.image;
        bookImage.alt = `${product.title} by ${product.author}`;
    }
    
   
    const bookTitle = document.querySelector('.book-title');
    if (bookTitle) 
    {
        bookTitle.textContent = `${product.title} - ${product.author}`;
    }
    

    const bookPrice = document.querySelector('.book-price');
    if (bookPrice) 
    {
        bookPrice.textContent = product.price;
    }
    
  
    const bookDescription = document.querySelector('.book-description');
    if (bookDescription) 
    {
        bookDescription.textContent = product.description;
    }
    
 
    const stars = document.querySelector('.stars');
    const ratingText = document.querySelector('.rating-text');
    if (stars && ratingText) 
    {
        const starCount = Math.floor(parseFloat(product.rating));
        stars.textContent = '★'.repeat(starCount) + '☆'.repeat(5 - starCount);
        ratingText.textContent = `${product.rating} (${product.reviews})`;
    }
}


if (window.location.pathname.includes('product.html')) 
{
    document.addEventListener('DOMContentLoaded', loadProductDetails);
}