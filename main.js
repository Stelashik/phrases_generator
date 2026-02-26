const vowels = ['А', 'И', 'О', 'Е', 'У'];
const consonants = ['Б', 'В', 'К', 'Р', 'С', 'П', 'Н', 'Т'];

const getName = () => {
    const nameList = ['Филиппа Филипповича', 'Борменталя', 'Шарикова', 'Юру', 'Алину'];
    let randomName = Math.floor(Math.random() * nameList.length);
    let getRandomName = nameList[randomName];

    return `Пятнистая дама прижимая руки к груди, с надеждой глядела на ${getRandomName}. 
    Тот важно нахмурился и, сев за стол, что-то записал:`;
}

const note = () => {
    const lettersForPhrase = ['Я', 'вам', 'сударыня', 'вставлю', 'яичники', 'обезьяны'];
    let newArray = [];
    for (let i = 0; i < lettersForPhrase.length; i++) {
       const newOrder = Math.floor(Math.random() * lettersForPhrase.length);
       newArray.push(lettersForPhrase[newOrder]);
    }
    return newArray.join(' ');
}

const getRandomLetter = (array) => {
  return array[Math.floor(Math.random() * array.length)];
};

const wordNameMaker = () => {
  const word = [];

  for (let i = 0; i < 3; i++) {
    word.push(getRandomLetter(vowels));      
    word.push(getRandomLetter(consonants));  
  }

  return word.join('');
};

const phrasesConnect = () => {
    console.log(getName());
    console.log('Запись: ' + note());
    console.log(wordNameMaker() + ' - ответ.');
}

phrasesConnect();