let color=['red','blue','green','purple','yellow',
    'pink','orange','skyblue','brown',
    'lightgray','lightgreen','coral','cyan','gray'
]
document.body.addEventListener('click',(e)=>{
    // console.log(e.type);
    // console.log(e.clientX,e.clientY);
    const element=document.createElement('div');
 
//  element.style.height='100px';
//  element.style.width='100px';
//  element.style.borderRadius='50%';
//  element.style.position='absolute';
element.textContent="HI";
element.classList.add('circle');
 element.style.left=`${e.clientX-25}px`;
 element.style.top=`${e.clientY-25}px`;
 element.style.backgroundColor=color[Math.floor(Math.random()*14)];
 document.body.append(element);
 setTimeout(()=>{
    element.remove();
 },5000)
})
// https://opentdb.com/api.php?amount=100
// General Knowledge

// Entertainment: Books

// Entertainment: Film

// Entertainment: Music

// Entertainment: Musicals & Theatres

// Entertainment: Television

// Entertainment: Video Games

// Entertainment: Board Games

// Science & Nature

// Science: Computers

// Science: Mathematics

// Mythology

// Sports

// Geography

// History

// Politics

// Art

// Celebrities

// Animals

// Vehicles

// Entertainment: Comics

// Science: Gadgets

// Entertainment: Japanese Anime & Manga

// Entertainment: Cartoon & Animations