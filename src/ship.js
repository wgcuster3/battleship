export class Ship {
    length;
    timesHit;
    sunk;

    constructor (length = 2){
        this.length = length;
        this.timesHit = 0;
        this.sunk = false;
    }

    hit () {
        this.timesHit++;
    }

    isSunk () {
        if (this.timesHit >= this.length){
            this.sunk = true;
        }

        return this.sunk;
    }
}