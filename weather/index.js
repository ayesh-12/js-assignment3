var weather =prompt("Enter your favourite Weather \n  " +
   "1. winter \n " +
   "2. summer \n" +
   "3. autumn \n" +
   "4. spring \n"
    
);

if(weather==="winter"){
    document.writeln(` 
         <h4>Weather</h4>
<div class="flip flip-vertical">
    <div class="front" style="background-image: url(https://i.pinimg.com/originals/8b/52/ab/8b52abc5c7e4f765c90d020f6b2078db.gif)">
       <h1 style="color: black !important;" class="text-shadow">Winter</hi>
    </div>
    <div class="back">
       <h2>Winter</h2>
       <p>Hope you enjoy the weather..</p>
    </div>
</div>

    <style>@import url('https://fonts.googleapis.com/css?family=Roboto+Mono');

* {
  box-sizing: border-box;
  font-weight: normal;
}

body {
  color: #555;
  background-image: url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTcK6UYtv6T3_kmxUlPXuftZjgL2f0kgPjGYw&s);
     background-repeat: no-repeat;
     background-size: cover;
 
  text-align: center;
  font-family: 'Roboto Mono';
  padding: 1em;
}

h1 {
  font-size: 2.2em;
}


.flip {
    position: relative;
    >.front,
    >.back {
        display: block;
        transition-timing-function: cubic-bezier(.175, .885, .32, 1.275);
        transition-duration: .5s;
        transition-property: transform, opacity;
        height:  400px !important;
    }
    >.front {
        transform: rotateY(0deg);
    }
    >.back {
        position: absolute;
        opacity: 0;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
        transform: rotateY(-180deg);
    }
    &:hover {
        >.front {
            transform: rotateY(180deg);
        }
        >.back {
            opacity: 1;
            transform: rotateY(0deg);
        }
    }
    &.flip-vertical {
        >.back {
            transform: rotateX(-180deg);
        }
        &:hover {
            >.front {
                transform: rotateX(180deg);
            }
            >.back {
                transform: rotateX(0deg);
            }
        }
    }
}


.flip {
    position: relative;
    display: inline-block;
    margin-right: 2px;
    margin-bottom: 1em;
    width: 400px;
    >.front,
    >.back {
      display: block;
      color: white;
      width: inherit;
      background-size: cover!important;
      background-position: center!important;
      height: 220px;
      padding: 1em 2em;
      background: #313131;
      border-radius: 10px;
      p {
        font-size: 0.9125rem;
        line-height: 160%;
        color: #999;
      }
    }
}

.text-shadow {
text-shadow: 1px 1px rgba(0, 0, 0, 0.04), 2px 2px rgba(0, 0, 0, 0.04), 3px 3px rgba(0, 0, 0, 0.04), 4px 4px rgba(0, 0, 0, 0.04), 0.125rem 0.125rem rgba(0, 0, 0, 0.04), 6px 6px rgba(0, 0, 0, 0.04), 7px 7px rgba(0, 0, 0, 0.04), 8px 8px rgba(0, 0, 0, 0.04), 9px 9px rgba(0, 0, 0, 0.04), 0.3125rem 0.3125rem rgba(0, 0, 0, 0.04), 11px 11px rgba(0, 0, 0, 0.04), 12px 12px rgba(0, 0, 0, 0.04), 13px 13px rgba(0, 0, 0, 0.04), 14px 14px rgba(0, 0, 0, 0.04), 0.625rem 0.625rem rgba(0, 0, 0, 0.04), 16px 16px rgba(0, 0, 0, 0.04), 17px 17px rgba(0, 0, 0, 0.04), 18px 18px rgba(0, 0, 0, 0.04), 19px 19px rgba(0, 0, 0, 0.04), 1.25rem 1.25rem rgba(0, 0, 0, 0.04);
}</style>`)
} else if(weather==="summer"){
    document.writeln(`   <h2 ><b>Weather</b></h2>
<div class="flip flip-vertical">
    <div class="front" style="background-image: url(https://www.picgifs.com/graphics/s/summer/graphics-summer-966448.gif)">
       <h1 style="color: black !important;" class="text-shadow">Summer</h1>
    </div>
    <div class="back">
       <h2>summer</h2>
       <p>Hope you enjoy the weather..</p>
    </div>
</div>

    <style>@import url('https://fonts.googleapis.com/css?family=Roboto+Mono');

* {
  box-sizing: border-box;
  font-weight: normal;
}

body {
  color: #555;
     background-image: url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqOONJoUXHwKMM5jhoj6uCGRATIraJCfDOnQ&s);
    background-repeat: no-repeat;
     background-size: cover;
     
  text-align: center;
  font-family: 'Roboto Mono';
  padding: 1em;
}

h1 {
  font-size: 2.2em;
}


.flip {
    position: relative;
    >.front,
    >.back {
        display: block;
        transition-timing-function: cubic-bezier(.175, .885, .32, 1.275);
        transition-duration: .5s;
        transition-property: transform, opacity;
        height:  400px !important;
    }
    >.front {
        transform: rotateY(0deg);
    }
    >.back {
        position: absolute;
        opacity: 0;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
        transform: rotateY(-180deg);
    }
    &:hover {
        >.front {
            transform: rotateY(180deg);
        }
        >.back {
            opacity: 1;
            transform: rotateY(0deg);
        }
    }
    &.flip-vertical {
        >.back {
            transform: rotateX(-180deg);
        }
        &:hover {
            >.front {
                transform: rotateX(180deg);
            }
            >.back {
                transform: rotateX(0deg);
            }
        }
    }
}


.flip {
    position: relative;
    display: inline-block;
    margin-right: 2px;
    margin-bottom: 1em;
    width: 400px;
    >.front,
    >.back {
      display: block;
      color: white;
      width: inherit;
      background-size: cover!important;
      background-position: center!important;
      height: 220px;
      padding: 1em 2em;
      background: #313131;
      border-radius: 10px;
      p {
        font-size: 0.9125rem;
        line-height: 160%;
        color: #999;
      }
    }
}

.text-shadow {
text-shadow: 1px 1px rgba(0, 0, 0, 0.04), 2px 2px rgba(0, 0, 0, 0.04), 3px 3px rgba(0, 0, 0, 0.04), 4px 4px rgba(0, 0, 0, 0.04), 0.125rem 0.125rem rgba(0, 0, 0, 0.04), 6px 6px rgba(0, 0, 0, 0.04), 7px 7px rgba(0, 0, 0, 0.04), 8px 8px rgba(0, 0, 0, 0.04), 9px 9px rgba(0, 0, 0, 0.04), 0.3125rem 0.3125rem rgba(0, 0, 0, 0.04), 11px 11px rgba(0, 0, 0, 0.04), 12px 12px rgba(0, 0, 0, 0.04), 13px 13px rgba(0, 0, 0, 0.04), 14px 14px rgba(0, 0, 0, 0.04), 0.625rem 0.625rem rgba(0, 0, 0, 0.04), 16px 16px rgba(0, 0, 0, 0.04), 17px 17px rgba(0, 0, 0, 0.04), 18px 18px rgba(0, 0, 0, 0.04), 19px 19px rgba(0, 0, 0, 0.04), 1.25rem 1.25rem rgba(0, 0, 0, 0.04);
}</style>`)
} else if(weather==="autumn"){
    document.writeln(` <h4>Weather</h4>
<div class="flip flip-vertical">
    <div class="front" style="background-image: url(https://i.pinimg.com/originals/f9/11/5a/f9115a04cf6388b53e783463eca8cdff.gif)">
       <h1 \ class="text-shadow">Autumn</hi>
    </div>
    <div class="back">
       <h2>Autumn</h2>
       <p>Hope you enjoy the weather..</p>
    </div>
</div>

    <style>@import url('https://fonts.googleapis.com/css?family=Roboto+Mono');

* {
  box-sizing: border-box;
  font-weight: normal;
}

body {
  color: #555;
background-image:url(data:image/jpeg;base64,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);
 background-repeat: no-repeat;
     background-size: cover;
  text-align: center;
  font-family: 'Roboto Mono';
  padding: 1em;
}

h1 {
  font-size: 2.2em;
}


.flip {
    position: relative;
    >.front,
    >.back {
        display: block;
        transition-timing-function: cubic-bezier(.175, .885, .32, 1.275);
        transition-duration: .5s;
        transition-property: transform, opacity;
        height:  400px !important;
    }
    >.front {
        transform: rotateY(0deg);
    }
    >.back {
        position: absolute;
        opacity: 0;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
        transform: rotateY(-180deg);
    }
    &:hover {
        >.front {
            transform: rotateY(180deg);
        }
        >.back {
            opacity: 1;
            transform: rotateY(0deg);
        }
    }
    &.flip-vertical {
        >.back {
            transform: rotateX(-180deg);
        }
        &:hover {
            >.front {
                transform: rotateX(180deg);
            }
            >.back {
                transform: rotateX(0deg);
            }
        }
    }
}


.flip {
    position: relative;
    display: inline-block;
    margin-right: 2px;
    margin-bottom: 1em;
    width: 400px;
    >.front,
    >.back {
      display: block;
      color: white;
      width: inherit;
      background-size: cover!important;
      background-position: center!important;
      height: 220px;
      padding: 1em 2em;
      background: #313131;
      border-radius: 10px;
      p {
        font-size: 0.9125rem;
        line-height: 160%;
        color: #999;
      }
    }
}

.text-shadow {
text-shadow: 1px 1px rgba(0, 0, 0, 0.04), 2px 2px rgba(0, 0, 0, 0.04), 3px 3px rgba(0, 0, 0, 0.04), 4px 4px rgba(0, 0, 0, 0.04), 0.125rem 0.125rem rgba(0, 0, 0, 0.04), 6px 6px rgba(0, 0, 0, 0.04), 7px 7px rgba(0, 0, 0, 0.04), 8px 8px rgba(0, 0, 0, 0.04), 9px 9px rgba(0, 0, 0, 0.04), 0.3125rem 0.3125rem rgba(0, 0, 0, 0.04), 11px 11px rgba(0, 0, 0, 0.04), 12px 12px rgba(0, 0, 0, 0.04), 13px 13px rgba(0, 0, 0, 0.04), 14px 14px rgba(0, 0, 0, 0.04), 0.625rem 0.625rem rgba(0, 0, 0, 0.04), 16px 16px rgba(0, 0, 0, 0.04), 17px 17px rgba(0, 0, 0, 0.04), 18px 18px rgba(0, 0, 0, 0.04), 19px 19px rgba(0, 0, 0, 0.04), 1.25rem 1.25rem rgba(0, 0, 0, 0.04);
}</style>`)
} else if (weather==="spring"){
    document.writeln(` <h4>Weather</h4>
<div class="flip flip-vertical">
    <div class="front" style="background-image: url(https://phoneky.co.uk/thumbs/screensavers/down/nature/naturaleza_bquaz2e8.gif)">
       <h1 \ class="text-shadow">Spring</hi>
    </div>
    <div class="back">
       <h2>Spring</h2>
       <p>Hope you enjoy the weather..</p>
    </div>
</div>

    <style>@import url('https://fonts.googleapis.com/css?family=Roboto+Mono');

* {
  box-sizing: border-box;
  font-weight: normal;
}

body {
  color: #555;
  background-image:url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSriFm_cwQdG6WbpV8uVDS9pNbDd1sCsR8SAg&s);
 
 background-repeat: no-repeat;
     background-size: cover;
  text-align: center;
  font-family: 'Roboto Mono';
  padding: 1em;
}

h1 {
  font-size: 2.2em;
}


.flip {
    position: relative;
    >.front,
    >.back {
        display: block;
        transition-timing-function: cubic-bezier(.175, .885, .32, 1.275);
        transition-duration: .5s;
        transition-property: transform, opacity;
        height:  500px !important;
    }
    >.front {
        transform: rotateY(0deg);
    }
    >.back {
        position: absolute;
        opacity: 0;
        top: 0px;
        left: 0px;
        width: 100%;
        height: 100%;
        transform: rotateY(-180deg);
    }
    &:hover {
        >.front {
            transform: rotateY(180deg);
        }
        >.back {
            opacity: 1;
            transform: rotateY(0deg);
        }
    }
    &.flip-vertical {
        >.back {
            transform: rotateX(-180deg);
        }
        &:hover {
            >.front {
                transform: rotateX(180deg);
            }
            >.back {
                transform: rotateX(0deg);
            }
        }
    }
}


.flip {
    position: relative;
    display: inline-block;
    margin-right: 2px;
    margin-bottom: 1em;
    width: 400px;
    >.front,
    >.back {
      display: block;
      color: white;
      width: inherit;
      background-size: cover!important;
      background-position: center!important;
      height: 220px;
      padding: 1em 2em;
      background: #313131;
      border-radius: 10px;
      p {
        font-size: 0.9125rem;
        line-height: 160%;
        color: #999;
      }
    }
}

.text-shadow {
text-shadow: 1px 1px rgba(0, 0, 0, 0.04), 2px 2px rgba(0, 0, 0, 0.04), 3px 3px rgba(0, 0, 0, 0.04), 4px 4px rgba(0, 0, 0, 0.04), 0.125rem 0.125rem rgba(0, 0, 0, 0.04), 6px 6px rgba(0, 0, 0, 0.04), 7px 7px rgba(0, 0, 0, 0.04), 8px 8px rgba(0, 0, 0, 0.04), 9px 9px rgba(0, 0, 0, 0.04), 0.3125rem 0.3125rem rgba(0, 0, 0, 0.04), 11px 11px rgba(0, 0, 0, 0.04), 12px 12px rgba(0, 0, 0, 0.04), 13px 13px rgba(0, 0, 0, 0.04), 14px 14px rgba(0, 0, 0, 0.04), 0.625rem 0.625rem rgba(0, 0, 0, 0.04), 16px 16px rgba(0, 0, 0, 0.04), 17px 17px rgba(0, 0, 0, 0.04), 18px 18px rgba(0, 0, 0, 0.04), 19px 19px rgba(0, 0, 0, 0.04), 1.25rem 1.25rem rgba(0, 0, 0, 0.04);
}</style>`)
} else{
    alert(`Please enter the given weather`)
}