

const competitors = [

  {
    name: "Bahira",

    books: [
      "Atomic Habits",
      "Deep Work",
      "Afghani girl"
    ],

    totalPages: [300, 250, 200],

    pagesRead: [300, 200, 150]
  },

  {
    name: "Sabira",

    books: [
      "Why me?",
      "Be your self",
      "Rich Dad Poor Dad"
    ],

    totalPages: [400, 220, 280],

    pagesRead: [350, 220, 280]
  },

  {
    name: "Mursal",

    books: [
      "Work on your self",
      "The Hobbit",
      "Ways"
    ],

    totalPages: [500, 320, 260],

    pagesRead: [400, 250, 200]
  },

  {
    name: "Zaid",

    books: [
      "Start With Why",
      "Atomic Habits",
      "Think and Grow Rich"
    ],

    totalPages: [240, 300, 280],

    pagesRead: [200, 300, 180]
  }

];



console.log("Welcome to The Reading Championship!\n");


for (let competitor of competitors) {

  console.log(
    `Hello ${competitor.name}! Welcome to the competition.`
  );

}


console.log("\n============================\n");




function calculateProgress(
  pagesRead,
  totalPages
) {

  return (pagesRead / totalPages) * 100;

}





function calculateTotalPagesRead(
  pagesReadArray
) {

  let total = 0;

  for (let pages of pagesReadArray) {

    total += pages;

  }

  return total;

}



function calculateCompletionRate(
  pagesReadArray,
  totalPagesArray
) {

  let totalPercentage = 0;

  for (let i = 0; i < pagesReadArray.length; i++) {

    totalPercentage += calculateProgress(
      pagesReadArray[i],
      totalPagesArray[i]
    );

  }

  return totalPercentage / pagesReadArray.length;

}




function awardPoints(
  totalPages,
  completionRate
) {

  return Math.round(
    totalPages + completionRate * 2
  );

}



const leaderboard = [];


for (let competitor of competitors) {

  

  const totalPagesRead =
    calculateTotalPagesRead(
      competitor.pagesRead
    );




  const completionRate =
    calculateCompletionRate(
      competitor.pagesRead,
      competitor.totalPages
    );


  

  const finalScore =
    awardPoints(
      totalPagesRead,
      completionRate
    );


  

  let title = "";

  if (totalPagesRead >= 400) {

    title = "Reading Star";

  }

  else if (totalPagesRead >= 250) {

    title =" Dedicated Reader";

  }

  else {

    title = "Rising Reader";

  }




  leaderboard.push({

    name: competitor.name,

    score: finalScore

  });


  

  console.log("-------------");

  console.log(
    `Competitor: ${competitor.name}`
  );

  console.log(
    `Total Pages Read: ${totalPagesRead}`
  );

  console.log(
    `Average Completion Rate: ${completionRate.toFixed(2)}%`
  );

  console.log(
    `Final Score: ${finalScore}`
  );

  console.log(
    `Title: ${title}`
  );

}


let champion = leaderboard[0];


for (let player of leaderboard) {

  if (player.score > champion.score) {

    champion = player;

  }

}



console.log("\n CHAMPION ");

console.log(

  `Champion of the Reading Championship: ${champion.name} with ${champion.score} points!`

);