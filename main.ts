namespace SpriteKind {
    export const Ball = SpriteKind.create()
    export const Goal = SpriteKind.create()
    export const Keeper = SpriteKind.create()
    export const PowerUp = SpriteKind.create()
}
function restoreP2Movement() {
    if (!(isCPU)) {
        controller.player2.moveSprite(p2, p2Speed, p2Speed)
    }
}
function triggerP2Tackle() {
    if (p2CanTackle && !(p2Stunned)) {
        p2CanTackle = false
        p2Tackling = true
        music.playTone(180, 80)
        angle3 = Math.atan2(ball.y - p2.y, ball.x - p2.x)
        controller.player2.moveSprite(p2, 0, 0)
        p2.vx = Math.cos(angle3) * 185
        p2.vy = Math.sin(angle3) * 185
        pause(250)
        p2.setVelocity(0, 0)
        p2Tackling = false
        restoreP2Movement()
        pause(2250)
        p2CanTackle = true
    }
}
controller.player2.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Pressed, function () {
    if (!(isCPU)) {
        triggerP2Tackle()
    }
})
function resetPositions() {
    p1.setPosition(45, 60)
    p2.setPosition(115, 60)
    leftKeeper.setPosition(11, 60)
    rightKeeper.setPosition(149, 60)
    ball.setPosition(80, 60)
    ball.setVelocity(0, 0)
    p2.setVelocity(0, 0)
}
function makePlayerSprite(color: number) {
    spriteImg = image.create(8, 8)
    spriteImg.fill(color)
    spriteImg.setPixel(0, 0, 0)
    spriteImg.setPixel(7, 0, 0)
    spriteImg.setPixel(0, 7, 0)
    spriteImg.setPixel(7, 7, 0)
    spriteImg.setPixel(2, 2, 1)
    spriteImg.setPixel(5, 2, 1)
    return spriteImg
}
function hitBall(source: Sprite, power2: number) {
    angle = Math.atan2(ball.y - source.y, ball.x - source.x)
    ball.vx = Math.cos(angle) * power2
    ball.vy = Math.sin(angle) * power2
}
controller.player2.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    if (!(isCPU)) {
        if (Math.abs(p2.x - ball.x) < 16 && Math.abs(p2.y - ball.y) < 16) {
            hitBall(p2, 200)
            music.playTone(330, 50)
        }
    }
})
function endMatch() {
    let p2Name = isCPU ? "CPU" : "Player 2"
    if (info.player1.score() > info.player2.score()) {
        game.splash("Time Up! Player 1 Wins!")
    } else {
        game.splash("Time Up! " + p2Name + " Wins!")
    }
    game.reset()
}
sprites.onOverlap(SpriteKind.Keeper, SpriteKind.Ball, function (keeper, soccerBall) {
    if (game.runtime() - lastKeeperHit > 150) {
        lastKeeperHit = game.runtime()
        hitBall(keeper, 140)
        music.playTone(220, 40)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Player, function (sprite1, sprite2) {
    if (p1Tackling && !(p2Tackling)) {
        p1Tackling = false
        p2Stunned = true
        music.playTone(130, 120)
        p2.startEffect(effects.ashes, 800)
        angle4 = Math.atan2(p2.y - p1.y, p2.x - p1.x)
        controller.player2.moveSprite(p2, 0, 0)
        p2.vx = Math.cos(angle4) * 120
        p2.vy = Math.sin(angle4) * 120
        pause(200)
        p2.setVelocity(0, 0)
        pause(800)
        p2Stunned = false
        restoreP2Movement()
    } else if (p2Tackling && !(p1Tackling)) {
        p2Tackling = false
        music.playTone(130, 120)
        p1.startEffect(effects.ashes, 800)
        angle5 = Math.atan2(p1.y - p2.y, p1.x - p2.x)
        controller.player1.moveSprite(p1, 0, 0)
        p1.vx = Math.cos(angle5) * 120
        p1.vy = Math.sin(angle5) * 120
        pause(200)
        p1.setVelocity(0, 0)
        pause(800)
        controller.player1.moveSprite(p1, p1Speed, p1Speed)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.Ball, function (player2, soccerBall) {
    if (game.runtime() - lastDribbleHit > 60) {
        lastDribbleHit = game.runtime()
        hitBall(player2, 95)
    }
})
sprites.onOverlap(SpriteKind.Player, SpriteKind.PowerUp, function (player2, boost) {
    boost.destroy(effects.confetti, 200)
    music.playTone(523, 100)
    if (player2 == p1) {
        p1Speed = 135
        controller.player1.moveSprite(p1, p1Speed, p1Speed)
        pause(4000)
        p1Speed = 85
        controller.player1.moveSprite(p1, p1Speed, p1Speed)
    } else {
        p2Boosted = true
        p2Speed = 135
        restoreP2Movement()
        pause(4000)
        p2Boosted = false
        p2Speed = 85
        restoreP2Movement()
    }
})
function pickColor(playerLabel: string) {
    choice = game.askForNumber("" + playerLabel + " Color: 1=Red 2=Blue 3=Yellow 4=Purple 5=Orange", 1)
    if (choice == 2) {
        return 8
    }
    if (choice == 3) {
        return 5
    }
    if (choice == 4) {
        return 10
    }
    if (choice == 5) {
        return 4
    }
    return 2
}
controller.player1.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    if (Math.abs(p1.x - ball.x) < 16 && Math.abs(p1.y - ball.y) < 16) {
        hitBall(p1, 200)
        music.playTone(330, 50)
    }
})
sprites.onOverlap(SpriteKind.Ball, SpriteKind.Goal, function (soccerBall, goal) {
    let p2Name = isCPU ? "CPU" : "Player 2"
    music.playTone(659, 150)
    if (goal == rightGoal) {
        info.player1.changeScoreBy(1)
        game.splash("GOAL! Player 1 Scores!")
    } else {
        info.player2.changeScoreBy(1)
        game.splash("GOAL! " + p2Name + " Scores!")
    }
    if (isOvertime) {
        endMatch()
    } else {
        resetPositions()
    }
})
controller.player1.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Pressed, function () {
    if (p1CanTackle) {
        p1CanTackle = false
        p1Tackling = true
        music.playTone(180, 80)
        angle2 = Math.atan2(ball.y - p1.y, ball.x - p1.x)
        controller.player1.moveSprite(p1, 0, 0)
        p1.vx = Math.cos(angle2) * 185
        p1.vy = Math.sin(angle2) * 185
        pause(250)
        p1.setVelocity(0, 0)
        p1Tackling = false
        controller.player1.moveSprite(p1, p1Speed, p1Speed)
        pause(2250)
        p1CanTackle = true
    }
})
let boost: Sprite = null
let targetY = 0
let angle2 = 0
let choice = 0
let angle5 = 0
let angle4 = 0
let p1Tackling = false
let angle = 0
let spriteImg: Image = null
let angle3 = 0
let p2Tackling = false
let p2Stunned = false
let p2Boosted = false
let ball: Sprite = null
let p2: Sprite = null
let p1: Sprite = null
let rightKeeper: Sprite = null
let leftKeeper: Sprite = null
let rightGoal: Sprite = null
let p2CanTackle = false
let p1CanTackle = false
let p2Speed = 0
let p1Speed = 0
let isOvertime = false
let isCPU = false
let lastKeeperHit = 0
let lastDribbleHit = 0
let cpuKickCooldown = 0

scene.setBackgroundColor(7)
let field = image.create(160, 120)
field.fill(7)
field.drawRect(4, 4, 152, 112, 1)
field.drawLine(80, 4, 80, 116, 1)
field.drawCircle(80, 60, 16, 1)
field.drawRect(4, 38, 16, 44, 1)
field.drawRect(140, 38, 16, 44, 1)
scene.setBackgroundImage(field)

let p1Color = 2
let p2Color = 8
p1Speed = 85
p2Speed = 85
p1CanTackle = true
p2CanTackle = true
let timeRemaining = 90

let modeChoice = game.askForNumber("Mode: 1 = vs CPU, 2 = 2 Players", 1)
isCPU = (modeChoice != 2)

p1Color = pickColor("P1")
p2Color = pickColor(isCPU ? "CPU" : "P2")
if (p1Color == p2Color) {
    p2Color = (p1Color == 2) ? 8 : 2
}

let leftGoalImg = image.create(5, 36)
leftGoalImg.fill(1)
let leftGoal = sprites.create(leftGoalImg, SpriteKind.Goal)
leftGoal.setPosition(3, 60)

let rightGoalImg = image.create(5, 36)
rightGoalImg.fill(1)
rightGoal = sprites.create(rightGoalImg, SpriteKind.Goal)
rightGoal.setPosition(157, 60)

leftKeeper = sprites.create(makePlayerSprite(p1Color), SpriteKind.Keeper)
leftKeeper.setPosition(11, 60)

rightKeeper = sprites.create(makePlayerSprite(p2Color), SpriteKind.Keeper)
rightKeeper.setPosition(149, 60)

p1 = sprites.create(makePlayerSprite(p1Color), SpriteKind.Player)
p1.setStayInScreen(true)
controller.player1.moveSprite(p1, p1Speed, p1Speed)

p2 = sprites.create(makePlayerSprite(p2Color), SpriteKind.Player)
p2.setStayInScreen(true)
restoreP2Movement()

let ballImg = img`
    . . 1 1 1 . . 
    . 1 f 1 f 1 . 
    1 1 1 f 1 1 1 
    1 f 1 1 1 f 1 
    1 1 1 f 1 1 1 
    . 1 f 1 f 1 . 
    . . 1 1 1 . . 
    `
ball = sprites.create(ballImg, SpriteKind.Ball)
info.player1.setScore(0)
info.player2.setScore(0)
resetPositions()

let boltImg = img`
    . . . 5 5 . . 
    . . 5 5 . . . 
    . 5 5 5 5 . . 
    . . . 5 5 . . 
    . . 5 5 . . . 
    . 5 5 . . . . 
    `

game.onPaint(function () {
    let label = isOvertime ? "OT" : timeRemaining.toString() + "s"
    screen.fillRect(68, 1, 24, 10, 15)
    screen.print(label, 72, 2, 1)
})

game.onUpdate(function () {
    targetY = Math.max(42, Math.min(78, ball.y))
    if (leftKeeper.y < targetY - 1) {
        leftKeeper.y += 1
    } else if (leftKeeper.y > targetY + 1) {
        leftKeeper.y -= 1
    }
    if (rightKeeper.y < targetY - 1) {
        rightKeeper.y += 1
    } else if (rightKeeper.y > targetY + 1) {
        rightKeeper.y -= 1
    }

    ball.vx *= 0.97
    ball.vy *= 0.97
    if (ball.y <= 7) {
        ball.y = 7
        ball.vy = Math.abs(ball.vy)
    } else if (ball.y >= 113) {
        ball.y = 113
        ball.vy = 0 - Math.abs(ball.vy)
    }
    if (ball.x <= 7) {
        ball.x = 7
        ball.vx = Math.abs(ball.vx)
    } else if (ball.x >= 153) {
        ball.x = 153
        ball.vx = 0 - Math.abs(ball.vx)
    }
})

game.onUpdateInterval(60, function () {
    if (cpuKickCooldown > 0) {
        cpuKickCooldown -= 60
    }
    if (isCPU && !(p2Tackling) && !(p2Stunned)) {
        let scoreDiff = info.player1.score() - info.player2.score()
        let difficulty = Math.max(0, Math.min(5, scoreDiff))
        let currentCpuSpeed = p2Boosted ? 135 : (65 + difficulty * 8)

        let aimOffsetX = Math.max(4, 10 - difficulty)
        let destX = Math.min(152, ball.x + aimOffsetX)
        let destY = ball.y

        if (difficulty >= 2 && ball.x < 130) {
            let goalAngle = Math.atan2(60 - ball.y, 3 - ball.x)
            destX = ball.x - Math.cos(goalAngle) * 7
            destY = ball.y - Math.sin(goalAngle) * 7
        }

        let dxTarget = destX - p2.x
        let dyTarget = destY - p2.y
        let distSqTarget = dxTarget * dxTarget + dyTarget * dyTarget

        if (distSqTarget > 4) {
            let moveAngle = Math.atan2(dyTarget, dxTarget)
            p2.vx = Math.cos(moveAngle) * currentCpuSpeed
            p2.vy = Math.sin(moveAngle) * currentCpuSpeed
        } else {
            p2.vx = 0
            p2.vy = 0
        }

        let dxBall = ball.x - p2.x
        let dyBall = ball.y - p2.y
        let distSqBall = dxBall * dxBall + dyBall * dyBall

        if (cpuKickCooldown <= 0 && distSqBall < 225 && p2.x > ball.x - 2) {
            if (randint(1, 100) <= (20 + difficulty * 15)) {
                hitBall(p2, 200)
                music.playTone(330, 50)
                cpuKickCooldown = 500
            }
        }

        let dxP1 = ball.x - p1.x
        let dyP1 = ball.y - p1.y
        let p1DistSq = dxP1 * dxP1 + dyP1 * dyP1
        if (p2CanTackle && p1DistSq < 324 && distSqBall > 256 && distSqBall < 1764) {
            if (randint(1, 100) <= (3 + difficulty * 4)) {
                triggerP2Tackle()
            }
        }
    }
})

game.onUpdateInterval(1000, function () {
    if (!(isOvertime)) {
        timeRemaining += 0 - 1
        if (timeRemaining <= 0) {
            if (info.player1.score() == info.player2.score()) {
                isOvertime = true
                game.splash("TIED! Next Goal Wins!")
                resetPositions()
            } else {
                endMatch()
            }
        }
    }
})

game.onUpdateInterval(8000, function () {
    if (sprites.allOfKind(SpriteKind.PowerUp).length == 0) {
        boost = sprites.create(boltImg, SpriteKind.PowerUp)
        boost.setPosition(randint(30, 130), randint(20, 100))
    }
})
