var game= prompt("choose the number  \n 1 . foward counting \n 2 .backword counting  \n 3 . Multiplication")
if ( game==="1"){
var starts = +prompt("Enter the starting number:");
var ends = +prompt("Enter the ending number:");


 document.writeln("<center><h5 style =color:blue >Forward Counting"  + ":</h5></center> ");
  document.writeln(`<style> h5{
      font-size: 3em;
      color: white;
      animation: fadeInZoom 2s ease-in-out forwards;
      opacity: 0;
    }

    @keyframes fadeInZoom {
      0% {
        opacity: 0;
        transform: scale(0.5);
      }
      100% {
        opacity: 1;
        transform: scale(1);
      }
    }</style>`)
     document.writeln(  `<style>
     body {
      background-image: url(https://image.slidesdocs.com/responsive-images/background/notebook-green-math-ruler-cute-education-powerpoint-background_c60b6f87b6__960_540.jpg);
      background-size: cover;
      background-repeat: no-repeat;
      background-position: center;
    } opacity:0.4;
</style>` );

if (starts <= ends) {
  for (var i = starts; i <= ends; i++) {
  document.writeln('<center>'+'<h3 >'+ i +"<br>"+'</h3>'+ '</center>')
  }
} else {
  console.log("Starting number should be less than or equal to ending number.");
}
} else if(game==="2"){

 

//BAKWARD COUNTING
var start = +prompt("Enter the start number:");
var end = +prompt("Enter the end number:");


 document.writeln("<center><h5 style =color:green >Backward Counting"  + ":</h5></center> ");
  document.writeln(`<style> h5{
      font-size: 3em;
      color: white;
      animation: fadeInZoom 2s ease-in-out forwards;
      opacity: 0;
    }

    @keyframes fadeInZoom {
      0% {
        opacity: 0;
        transform: scale(0.5);
      }
      100% {
        opacity: 1;
        transform: scale(1);
      }
    }</style>`)
     document.writeln(  `<style>
     body {
      background-image: url(https://image.slidesdocs.com/responsive-images/background/notebook-green-math-ruler-cute-education-powerpoint-background_c60b6f87b6__960_540.jpg);
      background-size: cover;
      background-repeat: no-repeat;
      background-position: center;
    } opacity:0.4;
</style>` );

if (start >= end) {
  for (var i = start; i >= end; i--) {
  
  document.writeln('<center>'+'<h3 >'+ i +"<br>"+'</h3>'+ '</center>')
  }
} else {
  console.log("Starting number should be greater than or equal to ending number.");
}
} else if(game==="3"){


   //Multiplication Table
  var number = +prompt("Enter a number for the table:");
  var length = +prompt("Enter the length of the table:");

  document.writeln("<center><h4 style =color:brown>Multiplication Table of " + number + ":</h4></center> ");
  document.writeln(`<style> h4{
      font-size: 3em;
      color: white;
      animation: fadeInZoom 2s ease-in-out forwards;
      opacity: 0;
    }

    @keyframes fadeInZoom {
      0% {
        opacity: 0;
        transform: scale(0.5);
      }
      100% {
        opacity: 1;
        transform: scale(1);
      }
    }</style>`)
  for (var i = 1; i <= length; i++) {
    document.writeln(  `<style>
     body {
      background-image: url(https://image.slidesdocs.com/responsive-images/background/notebook-green-math-ruler-cute-education-powerpoint-background_c60b6f87b6__960_540.jpg);
      background-size: cover;
      background-repeat: no-repeat;
      background-position: center;
    } opacity:0.4;
</style>` );
document.writeln( '<center>' + '<h2>'+  number+ " x " + i + " = " + (number * i) + "<br>"+ '</h2>'+'</center>')
  }

} else {
  document.writeln("Invalid choice. Please refresh and try again.");
}


