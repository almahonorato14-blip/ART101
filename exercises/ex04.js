let counter=0;

$("#needy-button").click( function(){
   
    counter = counter +1;
    $("#needy-button").html("Give Me An Order Of " + counter + " Pies") ;
});
