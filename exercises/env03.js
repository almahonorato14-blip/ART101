 let environmentTitle = "He Who Lives In A Pineapple Under the Sea";

let environmentElements = ["jellyfish fields", "bubbles", "krabby patty", "coral plants"];

let mainEntity = {
    name: "SpongeBob SquarePants",
    type: "Sea Sponge",
    mood: "Bubbly",
    isFlippingBurgers: true,
    hobbies: "Jellyfishing and Karate"
};

let scanCount = 0;

$("#btn-title").click(function() {
    scanCount = scanCount + 1;
    let htmlContent = "<h3>Location</h3><p>" + environmentTitle + "</p>";
    htmlContent += "<p class='scan-log'>Total system scans: " + scanCount + "</p>";
    
    $("#environment-output").html(htmlContent);
});

$("#btn-elements").click(function() {
    scanCount = scanCount + 1;
    
    let htmlContent = "<h3>Surrounding Elements</h3><ul>";
    htmlContent += "<li>" + environmentElements[0] + "</li>";
    htmlContent += "<li>" + environmentElements[1] + "</li>";
    htmlContent += "<li>" + environmentElements[2] + "</li>";
    htmlContent += "<li>" + environmentElements[3] + "</li>";
    htmlContent += "</ul>";
    htmlContent += "<p class='scan-log'>Total system scans: " + scanCount + "</p>";
    
    $("#environment-output").html(htmlContent);
});

$("#btn-resident").click(function() {
    scanCount = scanCount + 1;
    
    let htmlContent = "<h3>Resident File</h3>";
    htmlContent += "<p><strong>Name:</strong> " + mainEntity.name + "</p>";
    htmlContent += "<p><strong>Classification:</strong> " + mainEntity.type + "</p>";
    htmlContent += "<p><strong>Current State:</strong> " + mainEntity.mood + "</p>";
    htmlContent += "<p><strong>Interests:</strong> " + mainEntity.hobbies + "</p>";
    htmlContent += "<p class='scan-log'>Total system scans: " + scanCount + "</p>";
    
    $("#environment-output").html(htmlContent);
});
