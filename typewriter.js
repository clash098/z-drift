class Typer {
    // bleh these thingies do thingy
    STATE_DELETE = "delete";
    STATE_ADD = "add";
    STATE_WAIT = "wait";

    // this thingy helps us know when to swap between states and cool
    previous_step_timestamp;

    // make the class be a class :thumbsup:
    constructor(elements, texts, strikethrough_states) {
        this.elements = elements;
        this.texts = texts;
        this.strikethrough_states = strikethrough_states;
        this.running = false;
        this.state = this.STATE_ADD;
        this.current_text = 0;
        this.wait_counter = 0;
    }

    // change the text incrementally cool
    step(timestamp) {
        // make sure that timestamp works on first run
        if (this.previous_step_timestamp === undefined) {
            this.previous_step_timestamp = timestamp;
        }

        // keep track of passed time
        const elapsed = timestamp - this.previous_step_timestamp;

        // check if enough time passed
        if (elapsed > 100) {
            // reset the thingy
            this.previous_step_timestamp = timestamp;

            // case for states
            switch(this.state) {
                // if it is currently deleting
                case this.STATE_DELETE:
                    // check if fully deleted
                    if (this.elements.textContent.length) {
                        this.elements.textContent = this.elements.textContent.substring(0, this.elements.textContent.length - 1);
                    } else {
                        // swap the state
                        this.state = this.STATE_ADD;
                        this.current_text = (this.current_text + 1) % this.texts.length;

                        // toggle the strikethrough because yeah
                        if (this.strikethrough_states[this.current_text]) {
                            this.elements.classList.add("strikethrough");
                        } else {
                            this.elements.classList.remove("strikethrough");
                        }
                    }
                    break;

                // if it is currently adding stuff
                case this.STATE_ADD:
                    if (this.elements.textContent !== this.texts[this.current_text]) {
                        this.elements.textContent = this.texts[this.current_text].substring(0, this.elements.textContent.length + 1);
                    } else {
                        // wait for a little bit :3
                        this.state = this.STATE_WAIT;
                        this.wait_counter = 0;
                    }
                    break;
                    
                // if it is currently waiting
                case this.STATE_WAIT:
                    this.wait_counter++;
                    
                    if (this.wait_counter >= 20) {
                        this.state = this.STATE_DELETE;
                    }
                    break;
            }
        }
        // updates the thingy so it shows changes
        if (this.running) {
            window.requestAnimationFrame(this.step.bind(this));
        }
    }
    start() {
        // add the strikethrough words
        if (this.strikethrough_states[this.current_text]) {
            this.elements.classList.add("strikethrough");
        }

        // set it as running
        this.running = true;
        window.requestAnimationFrame(this.step.bind(this));
    }
}

// makes the thingy do the thingy am i right
const typer = new Typer(
    document.querySelector(".typewriter-text"),
    ["unreleased", "released"],
    [true, false]
);

// starts the thingy above ^
typer.start();