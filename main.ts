type states = "end" | "running" | "ready"
let state = "start"

let startTime = 0

let time = 0

const threshold = 50
radio.setTransmitPower(4)
radio.setGroup(67)

basic.showIcon(IconNames.Yes)

radio.onReceivedString(function (msg) {

    if (msg == "end" && state == "running") {

        time = (input.runningTime() - startTime) / 1000

        state = "end"

    }

})

input.onButtonPressed(Button.A, function () {

    state = "start"

    basic.showIcon(IconNames.Yes)

})

basic.forever(function () {

    if (state == "start" && input.lightLevel() < threshold) {

        state = "running"

        startTime = input.runningTime()

        radio.sendString("running")

        basic.showIcon(IconNames.Square)

    } else if (state == "end") {



        basic.showString("" + time + "s")

        basic.pause(1000)

    }

})
