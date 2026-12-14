
type states = "end" | "running" | "ready"

let state: states = "ready"
let referenceLight = 0
let startTime = 0
let sampleSum = 0

const thresholdLight = 30

// Změření referenčního světla
for (let i = 0; i < 5; i++) {
    sampleSum += input.lightLevel()
    basic.pause(100)
}

referenceLight = sampleSum / 5

// Nastavení komunikace
radio.setFrequencyBand(67)
radio.setTransmitPower(4)
radio.setGroup(67)

// Přijetí příkazu k zastavení stopek
radio.onReceivedValue(function (name, value) {
    if (name == "STOP" && state == "running") {
        state = "end"
        let elapsed = control.millis() - startTime
        basic.showNumber(elapsed)
    }
})

// Kontrola světla
basic.forever(function () {
    let actualLight = input.lightLevel()

    if (state == "ready") {
        if (referenceLight - actualLight > thresholdLight) {
            startTime = control.millis()
            state = "running"
        }
    }

    basic.pause(50)
})
