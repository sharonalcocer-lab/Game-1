class Start extends Scene {
    create() {
        this.engine.setTitle(this.engine.storyData.Title); // TODO: replace this text using this.engine.storyData to find the story title

    //Track if player has the key
        this.engine.hasKey = false;
        this.engine.triedDoor = false; //last thing added
        
        //Radio state
        this.engine.radioOn = false;


        this.engine.addChoice("Begin the story");
    }

    handleChoice() {
        
        this.engine.gotoScene(Location, this.engine.storyData.InitialLocation); // TODO: replace this text by the initial location of the story
    }
}

class Location extends Scene {
    create(key) {
        let locationData = this.engine.storyData.Locations[key];
        //console.log("location in scene", locationData, "key", key); // TODO: use `key` to get the data object for the current story location
        //SHow location text
        this.engine.show(locationData.Body); // TODO: replace this text by the Body of the location data
        
        

        if("Choices" in locationData) {
            console.log("hi")
            // TODO: check if the location has any Choices
            for(let choice of locationData.Choices) { // TODO: loop over the location's Choices
                //console.log("choice", choice)
                this.engine.addChoice(choice.Text, choice); // TODO: use the Text of the choice
                // TODO: add a useful second argument to addChoice so that the current code of handleChoice below works
            }
        } else {
            //console.log("no choices")
            this.engine.addChoice("The end.");
        }
    }

    handleChoice(choice) {
        if(!choice) {
            this.engine.gotoScene(End);
            return;
        }
        this.engine.show("> "+ choice.Text);
            //Lock check (for hidden door)
        if(choice.requiresKey && !this.engine.hasKey){
            this.engine.show("The hidden door is locked. You need to find a key first.");
                
                //button to stay in bedroom
            this.engine.addChoice("Go back", {
                Text: "Go back",
                Target: "Bedroom"
            });

            this.engine.triedDoor = true;

            return;
        }

            //Get key (from fridge)
            if(choice.action === "getKey"){
                if(!this.engine.hasKey){
                    this.engine.hasKey = true;
                    
                    if (!this.engine.triedDoor){
                    this.engine.show("You found a key. Now go find the hidden door.");
                }
                else{
                    this.engine.show("It looks like this is the key that opens that hidden door. Now get out of the house.");
                }

            }

                

            else{
                   this.engine.show("You have the key already.");
            }

            this.engine.gotoScene(Location, choice.Target);
            return;
                
        }
        //Radio mechanism
        if(choice.action === "radio"){
            this.engine.gotoScene(Radio, choice.Target);
            return;
        } 


        this.engine.gotoScene(Location, choice.Target);
                    
                
    }

}


    //Radio Custon Scene
class Radio extends Location{

    create(key){
        let locationData = this.engine.storyData.Locations[key];

        

        this.engine.radioOn = !this.engine.radioOn;

        if(this.engine.radioOn){
            //Random messages
            
            let messages;

            if(!this.engine.hasKey){
                messages = [
                    "A faint voice crackles: 'Check the trash... something useful was thrown away...'",
                    "Through the static, you hear: 'The key isn't where you'd expect... look in the garbage...",
                ];
            }
            
            

            let randomMessage = messages[Math.floor(Math.random() * messages.length)];
            this.engine.show("The radio turns ON.");
            this.engine.show(randomMessage);

        } else{
            this.engine.show("The radio clocks OFF. Silence fills the basement.");
        }

        //re add choices
        for(let choice of locationData.Choices){
                this.engine.addChoice(choice.Text, choice);
            }
        


    }
    //Done with assignment
    


}

class End extends Scene {
    create() {
        this.engine.show("<hr>");
        this.engine.show(this.engine.storyData.Credits);
    }
}

Engine.load(Start, 'myStory.json');