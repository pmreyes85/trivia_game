// Static trivia categories and questions.
// A category's icon is an emoji (`icon`) or a picture (`iconImage`).
export const categories = [
  { id: '1', name: 'Which Mercado Family Member', color: '#ffc53d', icon: '👪' },
  { id: '2', name: 'Christmas Movies & Songs', color: '#30a46c', icon: '🎄' },
  { id: '3', name: 'Filipino Christmas', color: '#8e4ec6', icon: '🇵🇭' },
  { id: '4', name: 'Pinoy Pop Culture', color: '#f76b15', icon: '🎤' },
  { id: '5', name: 'Mercado Family History', color: '#12a594', icon: '📜' }
];

// Points a question is worth: its number (Q1 = 1 pt ... Q10 = 10 pts).
// Add a `points:` field to a question to override this.
export const getQuestionPoints = (question) => question.points ?? question.id;

export const formatPoints = (points) => `${points} ${points === 1 ? 'pt' : 'pts'}`;

export const questions = {
  "1": [
    { id: 1, question: 'Which Mercado Family member has three first names?', answer: 'Sofia Antonia Maria' },
    { id: 2, question: 'How many Mercado family members were born in September?', answer: '5: Gel (Sep 1), Luigi (Sep 2), Alan (Sep 7), Paeng (Sep 11) and Brian (Sep 24)' },
    { id: 3, question: 'Which Mercado family members have diagnosed ADHD?', answer: 'Carlo, Bea R, Julian' },
    { id: 4, question: 'Which Mercado family member were Belle and Mulan in the Disney Xmas presentation?', answer: 'Poch and Chino' },
    { id: 5, question: 'Which Mercado family member was Rey in Palengke Star Wars video presentation?', answer: 'Bea Bravo' },
    { id: 6, question: 'Which Mercado family members are not twins but will be of same age?', answer: 'Erik and Brian' },
    { id: 7, question: 'Which Mercado family member cried when she received a black Bratz doll for Xmas?', answer: 'Inna' },
    { id: 8, question: 'Which Mercado family member was a storm trooper in Merry Merry Christmas video?', answer: 'Luigi' },
    { id: 9, question: 'Which Mercado family member wore a shirt with fake dollars in the pocket for a xmas eve?', answer: 'Jack' },
    { id: 10, question: 'Which Mercado family member was born on the exact same day and year as the singer who sang “last Christmas”?', answer: 'Ikit' }
  ],

  "2": [
    { id: 1, question: 'Which reindeer has a glowing red nose that guides Santa\'s sleigh?', answer: 'Rudolph', image: process.env.PUBLIC_URL + '/images/rudolph.webp' },
    { id: 2, question: 'In Home Alone, what is the name of the boy who is accidentally left behind by his family?', answer: 'Kevin McCallister', image: process.env.PUBLIC_URL + '/images/home_alone.jpg'},
    { id: 3, question: 'What color is the Grinch, who tries to steal Christmas from Whoville?', answer: 'Green' },
    { id: 4, question: 'Which Mariah Carey song, released in 1994, returns to the top of the charts every December?', answer: 'All I Want for Christmas Is You', image: process.env.PUBLIC_URL + '/images/mariah.png'},
    { id: 5, question: 'Ano ang titolo ng sikat na christmas song ni Ryan Cayabyab?', answer: 'Kumukutikutitap' },
    { id: 6, question: 'Sino ang kumanta ng "Himig ng Pasko"?', answer: 'APO Hiking Society' },
    { id: 7, question: 'Anong istasyon ng telebisyon ang naglabas ng christmas song na \'Star ng Pasko\'', answer: 'ABS-CBN' },
    { id: 8, question: 'In the movie Elf, what is the name of the human raised by elves, played by Will Ferrell?', answer: 'Buddy' },
    { id: 9, question: 'In The Nightmare Before Christmas, who is the Pumpkin King of Halloween Town?', answer: 'Jack Skellington' },
    { id: 10, question: 'Anong sikat na pinoy christmas song ang may original na lyrics na Cebuano?', answer: 'Ang Pasko ay Sumapit (Kasadya Ning Taknaa)' }
  ],

  "5": [
    { id: 1, question: 'From what town and province was Lolo Tatay from?', answer: 'Mexico, Pampanga' },
    { id: 2, question: 'What is the name of Lola Bangge’s father?', answer: 'Pedro Perez' },
    { id: 3, question: 'What is the middle name of Lola Bangge?', answer: 'Manalo' },
    { id: 4, question: 'What is the first and second names of the Mercado Family Viber group?', answer: 'Market Place, Palengke' },
    { id: 5, question: 'Which country did the sisters go to in October 2018 for a reunion?', answer: 'Hawaii' },
    { id: 6, question: 'What is the brand, the model and the color of Lolo Tatay’s car?', answer: 'Yellow Volkswagen Beetle' },
    { id: 7, question: 'How old was Lola Bangge when she gave birth to Tita Teyet?', answer: '42 yo' },
    { id: 8, question: 'Lolo Tatay was only a HS Graduate. Where did Lolo Tatay graduate in High School?', answer: 'Lacson College' },
    { id: 9, question: 'Where did Lolo Tatay and Lola Bangge first meet?', answer: 'Clark Air Base' },
    { id: 10, question: 'Lola Bangge has a Chinese blood. What is the surname of her Chinese grandmother?', answer: 'Guingcangco' }
  ],

  "3": [
    { id: 1, question: 'Ano ang tawag sa hugis-bituing ilaw na isinasabit tuwing Pasko?', answer: 'Parol' },
    { id: 2, question: 'Dekorasyong pamasko na nagpapakita ng pagsilang ni Hesus sa sabsaban, kasama sina Maria, Jose, mga pastol at ang Tatlong Hari. Ano ang tawag dito?', answer: 'Belen', image: process.env.PUBLIC_URL + '/images/belen.jpg' },
    { id: 3, question: 'Kakaning kulay ube na niluluto sa kawayan at nilalagyan ng niyog, mantikilya at muscovado. Madalas itong binibili paglabas ng Simbang Gabi. Ano ang tawag dito?', answer: 'Puto bumbong', image: process.env.PUBLIC_URL + '/images/puto_bumbong.jpg' },
    { id: 4, question: 'Tuwing araw ng Pasko, namamasko ang mga inaanak sa kanilang mga magulang sa binyag. Ano ang tawag sa mga magulang sa binyag?', answer: 'Ninong at Ninang' },
    { id: 5, question: 'Anong bahagi ng Metro Manila ang pinapailawan ang mga gusali ng ganito kapag pasko?', answer: 'Rockwell', image: process.env.PUBLIC_URL + '/images/rockwell.webp' },
    { id: 6, question: 'Ano ang tawag sa salu-salo ng pamilya tuwing bisperas ng Pasko?', answer: 'Noche Buena' },
    { id: 7, question: 'Sa anong petsa nagsisimula ang simbang gabi?', answer: 'December 16' },
    { id: 8, question: 'Tinatawag ding "Misa de Gallo" ang Simbang Gabi. Ano ang ibig sabihin ng "Misa de Gallo"?', answer: 'Rooster\'s Mass' },
    { id: 9, question: 'Ano ang tawag sa pagsasadula tuwing bisperas ng Pasko kung saan naghahanap sina Jose at Maria ng matutuluyan?', answer: 'Panunuluyan' },
    { id: 10, question: 'Ang queso de bola ay kilala sa ibang bansa bilang “Edam.” Saang bansa ito nagmula?', answer: 'Netherlands' }
  ],

  "4": [
    { id: 1, question: 'Ano ang tawag sa love team nina Alden Richards at Maine Mendoza na sumikat noong 2015?', answer: 'AlDub' },
    { id: 2, question: 'Anong relihiyosong grupo ang nagmamay-ari ng arenang ito?', answer: 'Iglesia ni Cristo', image: process.env.PUBLIC_URL + '/images/philippine_arena.jpg' },
    { id: 3, question: 'Saang sikat na kolehiyo nagaaral si Rene Baterbonia nung siya ay nasawi nitong Hunyo 2026? Clue: ito din ang kolehiyo ng Asst. Managing Director ng CPTI.', answer: 'Ateneo de Manila University', image: process.env.PUBLIC_URL + '/images/baterbonia.jpeg' },
    { id: 4, question: 'Sinong mga Disney princesses ang binigyang boses ni Lea Salonga?', answer: 'Princess Jasmine at Mulan', image: process.env.PUBLIC_URL + '/images/lea_salonga.jpg' },
    { id: 5, question: 'Anong ang highest grossing Filipino film of all time? Clue: ang setting nito ay sa Canada.', answer: 'Hello, Love, Again starring Kathryn Bernardo and Alden Richards'},
    { id: 6, question: 'Ano ang unang WTA tour ang napanalunan ni Alex Eala?', answer: '2026 Washington Open' },
    { id: 7, question: 'Sinong host ang nagkamali sa pag-anunsyo noong nanalo si Pia Wurtzbach ng Miss Universe noong 2015?', answer: 'Steve Harvey', image: process.env.PUBLIC_URL + '/images/pia_wurtzbach.avif' },
    { id: 8, question: 'Alin sa mga bansa na ito ang WALANG Jollibee: Guam, UK, Kuwait, Bahrain, Thailand?', answer: 'Thailand' },
    { id: 9, question: 'Ilang gintong medalya ang napanalunan ni Carlos Yulo sa Paris 2024 Olympics? Para sa anong events?', answer: '2 (floor exercise at vault)' },
    { id: 10, question: 'Sinong Pilipinong direktor ang nanalo ng Best Director sa Cannes Film Festival noong 2009 para sa pelikulang Kinatay?', answer: 'Brillante Mendoza' }
  ]
};

