namespace SpriteKind {
    export const Ball = SpriteKind.create()
    export const Goal = SpriteKind.create()
    export const Keeper = SpriteKind.create()
    export const PowerUp = SpriteKind.create()
}
controller.player2.onButtonEvent(ControllerButton.B, ControllerButtonEvent.Pressed, function () {
    if (p2CanTackle) {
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
        controller.player2.moveSprite(p2, p2Speed, p2Speed)
        pause(2250)
        p2CanTackle = true
    }
})
function resetPositions () {
    p1.setPosition(45, 60)
    p2.setPosition(115, 60)
    leftKeeper.setPosition(11, 60)
    rightKeeper.setPosition(149, 60)
    ball.setPosition(80, 60)
    ball.setVelocity(0, 0)
}
function makePlayerSprite (color: number) {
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
// 5. Dribbling, Kicking & Keeper Deflections
function hitBall (source: Sprite, power2: number) {
    angle = Math.atan2(ball.y - source.y, ball.x - source.x)
    ball.vx = Math.cos(angle) * power2
    ball.vy = Math.sin(angle) * power2
}
controller.player2.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    if (Math.abs(p2.x - ball.x) < 16 && Math.abs(p2.y - ball.y) < 16) {
        hitBall(p2, 200)
        music.playTone(330, 50)
    }
})
// 8. Scoring & Sudden Death Check
function endMatch () {
    if (info.player1.score() > info.player2.score()) {
        game.splash("Time Up! Player 1 Wins!")
    } else {
        game.splash("Time Up! Player 2 Wins!")
    }
    game.reset()
}
sprites.onOverlap(SpriteKind.Keeper, SpriteKind.Ball, function (keeper, soccerBall) {
    hitBall(keeper, 140)
    music.playTone(220, 40)
})
// Knockback & 1-Second Stun on Tackle Hit
sprites.onOverlap(SpriteKind.Player, SpriteKind.Player, function (sprite1, sprite2) {
    if (p1Tackling && !(p2Tackling)) {
        p1Tackling = false
        music.playTone(130, 120)
        p2.startEffect(effects.ashes, 800)
        angle4 = Math.atan2(p2.y - p1.y, p2.x - p1.x)
        controller.player2.moveSprite(p2, 0, 0)
        p2.vx = Math.cos(angle4) * 120
        p2.vy = Math.sin(angle4) * 120
        pause(200)
        p2.setVelocity(0, 0)
        pause(800)
        controller.player2.moveSprite(p2, p2Speed, p2Speed)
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
    hitBall(player2, 95)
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
        p2Speed = 135
        controller.player2.moveSprite(p2, p2Speed, p2Speed)
        pause(4000)
        p2Speed = 85
        controller.player2.moveSprite(p2, p2Speed, p2Speed)
    }
})
// 2. Team Color Selection at Start
function pickColor (playerLabel: string) {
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
// Power Kick (A Button: Q for P1, U for P2)
controller.player1.onButtonEvent(ControllerButton.A, ControllerButtonEvent.Pressed, function () {
    if (Math.abs(p1.x - ball.x) < 16 && Math.abs(p1.y - ball.y) < 16) {
        hitBall(p1, 200)
        music.playTone(330, 50)
    }
})
sprites.onOverlap(SpriteKind.Ball, SpriteKind.Goal, function (soccerBall, goal) {
    music.playTone(659, 150)
    if (goal == rightGoal) {
        info.player1.changeScoreBy(1)
        game.splash("GOAL! Player 1 Scores!")
    } else {
        info.player2.changeScoreBy(1)
        game.splash("GOAL! Player 2 Scores!")
    }
    if (isOvertime) {
        endMatch()
    } else {
        resetPositions()
    }
})
// 6. Slide Tackle Mechanic (B Button: E for P1, O for P2)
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
// 1. Setup Pitch & Variables
scene.setBackgroundColor(7)
let field = image.create(160, 120)
field.fill(7)
// White lines
field.drawRect(4, 4, 152, 112, 1)
// Halfway line
field.drawLine(80, 4, 80, 116, 1)
// Center circle
field.drawCircle(80, 60, 16, 1)
// Left penalty box
field.drawRect(4, 38, 16, 44, 1)
// Right penalty box
field.drawRect(140, 38, 16, 44, 1)
scene.setBackgroundImage(field)
let p1Color = 2
let p2Color = 8
p1Speed = 85
p2Speed = 85
p1CanTackle = true
p2CanTackle = true
let timeRemaining = 90
p1Color = pickColor("P1")
p2Color = pickColor("P2")
if (p1Color == p2Color) {
    p2Color = (p1Color == 2) ? 8 : 2
}
// 3. Create Goals & AI Goalkeepers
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
// 4. Create Players & Ball
p1 = sprites.create(makePlayerSprite(p1Color), SpriteKind.Player)
p1.setStayInScreen(true)
controller.player1.moveSprite(p1, p1Speed, p1Speed)
p2 = sprites.create(makePlayerSprite(p2Color), SpriteKind.Player)
p2.setStayInScreen(true)
controller.player2.moveSprite(p2, p2Speed, p2Speed)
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
// 7. Speed Boost Power-Ups (Spawns every 8 seconds)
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
// 10. Game Loop: AI Keepers, Ball Physics & Timer Display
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
// 9. Countdown Match Timer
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
